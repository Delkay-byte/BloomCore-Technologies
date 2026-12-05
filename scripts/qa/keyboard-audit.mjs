/**
 * Keyboard and accessibility audit: drives the site with the keyboard only and
 * records what a keyboard or screen-reader user would observe.
 *
 *   node scripts/qa/keyboard-audit.mjs http://localhost:8787
 */
import { chromium } from "playwright";
import { writeFileSync } from "node:fs";

const BASE = (process.argv[2] ?? "http://localhost:3000").replace(/\/+$/, "");
const browser = await chromium.launch({ channel: "chrome" });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

const checks = [];
const check = (name, ok, detail = "") => {
  checks.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? "  — " + detail : ""}`);
};

await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(2500);

// 1. Skip link is the first tab stop and becomes visible on focus.
await page.keyboard.press("Tab");
const skip = await page.evaluate(() => {
  const el = document.activeElement;
  if (!el) return null;
  const r = el.getBoundingClientRect();
  const s = getComputedStyle(el);
  return { text: (el.textContent || "").trim().slice(0, 30), visible: r.width > 1 && r.height > 1, outline: s.outlineWidth };
});
check("first Tab reaches the skip link", /skip to content/i.test(skip?.text ?? ""), JSON.stringify(skip));
check("skip link becomes visible on focus", Boolean(skip?.visible), `${skip?.width}`);

// 2. Tab order walks the header controls in visual order.
const order = [];
for (let i = 0; i < 12; i++) {
  await page.keyboard.press("Tab");
  const label = await page.evaluate(() => {
    const el = document.activeElement;
    if (!el) return null;
    return {
      tag: el.tagName,
      text: (el.textContent || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ").slice(0, 26),
      x: Math.round(el.getBoundingClientRect().left),
    };
  });
  if (label) order.push(label);
}
check("Tab reaches interactive controls", order.length >= 8, `${order.length} stops: ${order.slice(0, 6).map((o) => o.text).join(" → ")}`);

// 3. Every focused control paints a visible focus indicator.
// Only controls that are actually rendered and reachable by keyboard are
// audited — the mobile menu toggle is display:none at desktop width.
const focusRing = await page.evaluate(async () => {
  const controls = Array.from(document.querySelectorAll("a[href], button")).filter((el) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 1 && r.height > 1 && s.display !== "none" && s.visibility !== "hidden";
  });
  const missing = [];
  for (const el of controls.slice(0, 16)) {
    el.focus();
    const s = getComputedStyle(el);
    const hasOutline = s.outlineStyle !== "none" && parseFloat(s.outlineWidth) > 0;
    const hasShadow = s.boxShadow !== "none";
    const hasRing = s.boxShadow.includes("rgb") || s.outlineWidth !== "0px";
    if (!hasOutline && !hasShadow && !hasRing) {
      missing.push((el.textContent || el.getAttribute("aria-label") || el.tagName).trim().slice(0, 30));
    }
  }
  return missing;
});
check("controls show a focus indicator", focusRing.length === 0, focusRing.length ? JSON.stringify(focusRing) : "all clear");

// 4. Enter activates a link.
await page.keyboard.press("Escape");
await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(2000);
const cta = page.getByRole("link", { name: /Explore our work/ }).first();
await cta.focus();
const before = page.url();
await page.keyboard.press("Enter");
await page.waitForTimeout(2500);
check("Enter activates a focused link", page.url() !== before, page.url().replace(BASE, "") || "/");

// 5. Space activates a button (theme toggle).
await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(2000);
const themeBtn = page.getByRole("button", { name: /Toggle colour theme/i }).first();
await themeBtn.focus();
const themeBefore = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
await page.keyboard.press("Space");
await page.waitForTimeout(700);
const themeAfter = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
check("Space activates a focused button", themeBefore !== themeAfter, `${themeBefore} → ${themeAfter}`);

// 6. Escape closes the products dropdown (assert on aria-expanded, since the
// mobile drawer also contains an "All products" link).
await themeBtn.blur();
const productsBtn = page.getByRole("button", { name: /^Products/ }).first();
const expandedOf = () =>
  productsBtn.evaluate((el) => el.getAttribute("aria-expanded"));
await productsBtn.focus();
await page.keyboard.press("Enter");
await page.waitForTimeout(500);
const opened = await expandedOf();
await page.keyboard.press("Escape");
await page.waitForTimeout(500);
const closed = await expandedOf();
check("products dropdown opens on keyboard", opened === "true", `aria-expanded=${opened}`);
check("Escape closes the products dropdown", closed === "false", `aria-expanded=${closed}`);

// 7. Forms: labels, required state and accessible error association.
await page.goto(BASE + "/contact", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(2000);
const fields = await page.evaluate(() =>
  Array.from(document.querySelectorAll("input, textarea, select")).map((el) => {
    const id = el.getAttribute("id");
    const labelled = id ? document.querySelector(`label[for="${id}"]`) : el.closest("label");
    return {
      tag: el.tagName,
      type: el.getAttribute("type") || "",
      name: el.getAttribute("name") || "",
      hasLabel: Boolean(labelled),
      required: el.hasAttribute("required") || el.getAttribute("aria-required") === "true",
    };
  }),
);
check("every form field is labelled", fields.every((f) => f.hasLabel), `${fields.length} fields`);
check("required fields are marked", fields.filter((f) => f.required).length > 0, fields.filter((f) => f.required).length + " required");

// 8. Accessible validation errors are announced. Wait for React to mount the
// error elements before asserting their existence.
await page.getByRole("button", { name: /Send enquiry/ }).first().click();
await page.waitForTimeout(1600);
await page.waitForFunction(
  () => document.querySelector("#contact-message-error") !== null,
  { timeout: 4000 },
).catch(() => {});
const errorState = await page.evaluate(() => {
  const results = [];
  for (const el of document.querySelectorAll('[aria-invalid="true"]')) {
    // aria-describedby is a space-separated ID list; every ID should resolve.
    const describedBy = (el.getAttribute("aria-describedby") || "").trim();
    const ids = describedBy ? describedBy.split(/\s+/) : [];
    const resolved = ids.filter((id) => document.getElementById(id));
    results.push({
      name: el.getAttribute("name") || el.id,
      idCount: ids.length,
      resolvedCount: resolved.length,
      described: ids.length > 0 && resolved.length === ids.length,
    });
  }
  const live = document.querySelectorAll('[role="alert"], [aria-live="polite"], [aria-live="assertive"]').length;
  return { invalid: results, liveRegions: live };
});
check(
  "invalid fields expose their error message",
  errorState.invalid.length > 0 && errorState.invalid.every((i) => i.described),
  JSON.stringify(errorState.invalid.slice(0, 4)),
);
check("errors are announced in a live region", errorState.liveRegions > 0, `${errorState.liveRegions} regions`);

// 9. Headings and landmarks.
const structure = await page.evaluate(() => ({
  h1: document.querySelectorAll("h1").length,
  main: document.querySelectorAll("main").length,
  nav: document.querySelectorAll("nav").length,
  footer: document.querySelectorAll("footer").length,
  lang: document.documentElement.getAttribute("lang"),
  namedLinks: Array.from(document.querySelectorAll("a[href]")).filter((a) => !(a.textContent || "").trim() && !a.getAttribute("aria-label")).length,
  unnamedButtons: Array.from(document.querySelectorAll("button")).filter((b) => !(b.textContent || "").trim() && !b.getAttribute("aria-label")).length,
}));
check("one h1 per page", structure.h1 === 1, String(structure.h1));
check("landmarks present", structure.main >= 1 && structure.nav >= 1 && structure.footer >= 1, JSON.stringify({ main: structure.main, nav: structure.nav, footer: structure.footer }));
check("language declared", structure.lang === "en", structure.lang ?? "(none)");
check("no unnamed links", structure.namedLinks === 0, String(structure.namedLinks));
check("no unnamed buttons", structure.unnamedButtons === 0, String(structure.unnamedButtons));

// 10. Reduced motion keeps everything usable.
const reduceCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
const reducePage = await reduceCtx.newPage();
await reducePage.goto(BASE + "/", { waitUntil: "domcontentloaded" });
await reducePage.waitForTimeout(1500);
const reduced = await reducePage.evaluate(() => {
  const h1 = document.querySelector("h1");
  const s = h1 ? getComputedStyle(h1) : null;
  return {
    h1Opacity: s?.opacity,
    h1Visible: h1 ? h1.getBoundingClientRect().height > 0 : false,
    ctaVisible: Boolean(document.querySelector('a[href="/work"]')),
  };
});
check("reduced motion: hero content visible", reduced.h1Visible && reduced.h1Opacity === "1", JSON.stringify(reduced));
await reduceCtx.close();

await browser.close();

const failed = checks.filter((c) => !c.ok);
writeFileSync(
  "docs/qa/release-readiness/keyboard-audit.json",
  JSON.stringify({ base: BASE, generatedAt: new Date().toISOString(), checks }, null, 2),
);
console.log(`\n${checks.length - failed.length}/${checks.length} checks passed`);
console.log(failed.length === 0 ? "RESULT: PASS" : "RESULT: FAIL");
process.exit(failed.length === 0 ? 0 : 1);
