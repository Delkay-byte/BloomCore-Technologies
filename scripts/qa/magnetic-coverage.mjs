/**
 * Magnetic coverage: proves every button and button-styled control on every
 * public route responds to the pointer, and that each one springs back to rest
 * after the pointer leaves.
 *
 * Classification mirrors the rule in src/components/MagneticButtons.tsx:
 *   - every enabled <button> is a control, except those inside the mobile drawer
 *     and those marked data-no-magnetic
 *   - an anchor is a control when it is pill-shaped (radius >= 999px) or is
 *     rounded (>= 6px) with its own fill or border
 *   - plain text / content links and whole-card links are reported separately
 *     and are not required to move
 *
 * For each control the pointer enters at its centre, moves to a point near the
 * lower-right edge (still inside), and the inline `translate` is read. A control
 * passes when that offset is non-zero; the run fails if the pointer leaves and
 * the element is still offset.
 *
 *   node scripts/qa/magnetic-coverage.mjs http://localhost:8787
 */
import { chromium } from "playwright";

const BASE = process.argv[2] ?? "http://localhost:3000";
const ROUTES = [
  "/",
  "/about",
  "/products",
  "/products/schemeknit",
  "/products/maacash",
  "/products/tillproof",
  "/services",
  "/work",
  "/resources",
  "/resources/scheme-of-learning-to-weekly-lesson-plans",
  "/founder",
  "/contact",
];

const browser = await chromium.launch({ channel: "chrome" });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

const consoleErrors = [];
page.on("pageerror", (error) => consoleErrors.push(`${error.message}`));
page.on("console", (message) => {
  if (message.type() === "error") consoleErrors.push(message.text().slice(0, 160));
});

const results = [];

for (const route of ROUTES) {
  await page.goto(BASE + route, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2200);

  const inventory = await page.evaluate(() => {
    const isControl = (el) => {
      if (el.closest("[data-no-magnetic]") || el.closest("#mobile-navigation")) return false;
      if (el.tagName === "BUTTON") return !el.disabled;
      const style = getComputedStyle(el);
      const radius = parseFloat(style.borderTopLeftRadius);
      if (radius >= 999) return true;
      if (!Number.isFinite(radius) || radius < 6) return false;
      const alpha = (value) => {
        const parts = value.match(/[\d.]+/g);
        if (!parts) return 0;
        return parts.length >= 4 ? Number(parts[3]) : 1;
      };
      const filled = style.backgroundImage !== "none" || alpha(style.backgroundColor) > 0.02;
      const bordered = parseFloat(style.borderTopWidth) > 0 && alpha(style.borderTopColor) > 0.05;
      return filled || bordered;
    };

    const els = Array.from(document.querySelectorAll("button, a[href]"));
    const items = [];
    els.forEach((el, index) => {
      const rect = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      if (rect.width < 32 || rect.height < 28 || rect.height > 120) return;
      if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) return;
      items.push({
        index,
        control: isControl(el),
        tag: el.tagName,
        text: (el.textContent || el.getAttribute("aria-label") || "")
          .trim()
          .replace(/\s+/g, " ")
          .slice(0, 44),
      });
    });
    return items;
  });

  const handles = await page.evaluateHandle(() => Array.from(document.querySelectorAll("button, a[href]")));

  let tested = 0;
  let moved = 0;
  let stuck = 0;
  const failures = [];
  let textLinks = 0;

  for (const item of inventory) {
    if (!item.control) {
      textLinks += 1;
      continue;
    }

    const element = (await handles.evaluateHandle((els, index) => els[index], item.index)).asElement();
    if (!element) continue;

    await element.scrollIntoViewIfNeeded().catch(() => {});
    const box = await element.boundingBox();
    if (!box) continue;
    // Skip anything under the sticky header or outside the viewport.
    const cy = box.y + box.height / 2;
    if (cy < 100 || cy > 890) continue;

    const cx = box.x + box.width / 2;
    await page.mouse.move(cx, cy);
    await page.waitForTimeout(60);
    await page.mouse.move(
      Math.min(1439, cx + box.width * 0.34),
      Math.min(899, cy + box.height * 0.28),
    );
    await page.waitForTimeout(520);

    tested += 1;
    const pulled = await element.evaluate((el) => el.style.translate || "").catch(() => "");
    if (pulled && pulled !== "0px 0px") moved += 1;
    else failures.push(`no pull: ${item.tag} "${item.text}"`);

    await page.mouse.move(720, 160);
    // The release spring eases back over ~0.9s at 60fps; sample after that.
    await page.waitForTimeout(1100);
    const relaxed = await element.evaluate((el) => el.style.translate || "").catch(() => "");
    if (relaxed && relaxed !== "0px 0px") {
      stuck += 1;
      failures.push(`stuck at "${relaxed}": ${item.tag} "${item.text}"`);
    }
  }

  const ok = tested === 0 || (moved === tested && stuck === 0);
  results.push({ route, tested, moved, stuck, textLinks, ok, failures });
  console.log(
    `${ok ? "PASS" : "FAIL"}  ${route.padEnd(40)} magnetic ${moved}/${tested}` +
      ` (${textLinks} text/card links not required)` +
      (stuck ? `, stuck ${stuck}` : ""),
  );
  for (const failure of failures.slice(0, 8)) console.log(`        ${failure}`);
}

await browser.close();

const totalTested = results.reduce((sum, row) => sum + row.tested, 0);
const totalMoved = results.reduce((sum, row) => sum + row.moved, 0);
const allPassed = results.every((row) => row.ok) && consoleErrors.length === 0;

console.log("");
console.log(`TOTAL: ${totalMoved}/${totalTested} button-like controls magnetic across ${results.length} routes`);
console.log(`Console errors: ${consoleErrors.length}`);
for (const error of consoleErrors.slice(0, 5)) console.log(`  ${error}`);
console.log(allPassed ? "RESULT: PASS" : "RESULT: FAIL");

import { writeFileSync } from "node:fs";
writeFileSync(
  "docs/qa/release-readiness/magnetic-coverage.json",
  JSON.stringify({ base: BASE, results, consoleErrors, totalTested, totalMoved }, null, 2),
);

process.exit(allPassed ? 0 : 1);
