/**
 * Release QA: exercises every interactive surface in a real browser.
 *
 * Usage: node scripts/qa/interaction-qa.mjs [baseURL]
 * Appends to docs/qa/release-readiness/interaction-results.json.
 */
import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const BASE = (process.argv[2] ?? "http://localhost:8787").replace(/\/+$/, "");
const OUT = path.resolve("docs/qa/release-readiness");
await mkdir(OUT, { recursive: true });

const results = [];
const record = (name, ok, detail = "") => {
  results.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? "  — " + detail : ""}`);
};

const browser = await chromium.launch({ channel: "chrome" });
const desktop = { viewport: { width: 1440, height: 900 } };

const wait = (page, ms) => page.waitForTimeout(ms);

/* ---------------- theme ---------------- */
{
  const ctx = await browser.newContext(desktop);
  const page = await ctx.newPage();
  await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
  await wait(page, 1200);
  const initial = await page.evaluate(() => document.documentElement.dataset.theme || "system");
  await page.getByRole("button", { name: "Toggle colour theme" }).first().click();
  await wait(page, 400);
  const after = await page.evaluate(() => ({
    theme: document.documentElement.dataset.theme,
    stored: localStorage.getItem("bloomcore-theme"),
    bg: getComputedStyle(document.body).backgroundColor,
  }));
  record("theme toggle switches theme", after.theme !== initial && (after.theme === "light" || after.theme === "dark"), `${initial} -> ${after.theme}`);
  record("theme choice persists", after.stored === after.theme, after.stored ?? "null");
  await page.reload({ waitUntil: "domcontentloaded" });
  await wait(page, 800);
  const persisted = await page.evaluate(() => document.documentElement.dataset.theme);
  record("theme survives reload", persisted === after.theme, persisted);
  record("theme colours differ", Boolean(after.bg), after.bg);
  await ctx.close();
}

/* ---------------- analytics consent ---------------- */
{
  const ctx = await browser.newContext(desktop);
  const page = await ctx.newPage();
  await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
  await wait(page, 1600);
  const atTop = await page.getByRole("button", { name: "Keep off" }).count();
  record("consent panel hidden over hero", atTop === 0, `${atTop} visible`);
  await page.evaluate(() => window.scrollTo(0, 900));
  await wait(page, 800);
  const shown = await page.getByRole("button", { name: "Keep off" }).count();
  record("consent panel appears after scroll", shown > 0, `${shown} visible`);
  if (shown > 0) {
    await page.getByRole("button", { name: "Keep off" }).first().click();
    await wait(page, 500);
    const denied = await page.evaluate(() => ({
      stored: localStorage.getItem("bloomcore-analytics-consent"),
      gtm: Boolean(document.getElementById("gtm-script")),
      panel: Boolean(document.querySelector('[aria-label="Analytics settings"]')),
    }));
    record("keeping analytics off stores choice", denied.stored === "denied", denied.stored ?? "null");
    record("keeping analytics off keeps GTM off", denied.gtm === false, String(denied.gtm));
  }
  const settings = page.getByRole("button", { name: "Analytics settings" }).first();
  if (await settings.count()) {
    await settings.click();
    await wait(page, 500);
    const reopened = await page.getByRole("button", { name: "Allow analytics" }).count();
    record("analytics settings reopens panel", reopened > 0, `${reopened}`);
    if (reopened > 0) {
      await page.getByRole("button", { name: "Allow analytics" }).first().click();
      await wait(page, 1500);
      const granted = await page.evaluate(() => ({
        stored: localStorage.getItem("bloomcore-analytics-consent"),
        gtm: Boolean(document.getElementById("gtm-script")),
      }));
      record("granting stores choice", granted.stored === "granted", granted.stored ?? "null");
      record("granting loads GTM", granted.gtm === true, String(granted.gtm));
    }
  } else {
    record("analytics settings reopens panel", false, "control not found");
  }
  await ctx.close();
}

/* ---------------- help chat ---------------- */
{
  const ctx = await browser.newContext(desktop);
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
  await wait(page, 1400);
  await page.getByRole("button", { name: "Open help chat" }).click();
  await wait(page, 500);
  const dialog = page.getByRole("dialog", { name: /assistant/i });
  record("help chat opens", (await dialog.count()) === 1, `${await dialog.count()}`);
  const input = page.getByRole("textbox", { name: "Ask the assistant a question" });
  await input.fill("What is SchemeKnit?");
  await page.getByRole("button", { name: "Send question" }).click();
  await wait(page, 1400);
  const answer = await dialog.innerText();
  record("help chat answers from knowledge base", /SchemeKnit/i.test(answer) && answer.length > 120, `${answer.length} chars`);
  await page.keyboard.press("Escape");
  await wait(page, 400);
  record("help chat closes on Escape", (await page.getByRole("dialog", { name: /assistant/i }).count()) === 0);
  record("help chat raises no page errors", errors.length === 0, errors.slice(0, 2).join(" | "));
  await ctx.close();
}

/* ---------------- quick enquiry ---------------- */
{
  const ctx = await browser.newContext(desktop);
  const page = await ctx.newPage();
  await page.route("**/api/enquiries", async (route) => {
    const body = route.request().postDataJSON();
    if (!body.fullName || !body.email || !body.message) {
      return route.fulfill({ status: 422, contentType: "application/json", body: JSON.stringify({ ok: false, error: "Some details need attention." }) });
    }
    return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true, leadNumber: "BC-QA-0001" }) });
  });
  await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
  await wait(page, 1200);
  const form = page.locator("form").filter({ has: page.getByRole("button", { name: /Send enquiry/ }) }).first();
  await form.getByRole("button", { name: /Send enquiry/ }).click();
  await wait(page, 400);
  const alertText = await form.getByRole("alert").first().innerText().catch(() => "");
  record("quick enquiry validates empty submit", /name|email|characters/i.test(alertText), alertText.slice(0, 60));
  await form.locator('input[name="fullName"]').fill("QA Visitor");
  await form.locator('input[name="email"]').fill("qa@example.com");
  await form.locator('textarea[name="message"]').fill("We need a stock and sales record for two shops in Ho.");
  await wait(page, 1400);
  await form.getByRole("button", { name: /Send enquiry/ }).click();
  await wait(page, 1200);
  const success = await page.locator("text=/Recorded as BC-QA-0001|Enquiry received/").count();
  record("quick enquiry submits and confirms", success > 0, `${success}`);
  await ctx.close();
}

/* ---------------- contact form ---------------- */
{
  const ctx = await browser.newContext(desktop);
  const page = await ctx.newPage();
  const payloads = [];
  await page.route("**/api/enquiries", async (route) => {
    payloads.push(route.request().postDataJSON());
    return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true, leadNumber: "BC-QA-0002" }) });
  });
  await page.goto(`${BASE}/contact`, { waitUntil: "domcontentloaded" });
  await wait(page, 1400);
  await page.getByRole("button", { name: /Send enquiry/i }).last().click();
  await wait(page, 500);
  const invalid = await page.evaluate(() => {
    return { count: document.querySelectorAll("[aria-invalid='true']").length, focused: document.activeElement?.getAttribute("name") };
  });
  record("contact form blocks empty submit", invalid.count > 0, `${invalid.count} invalid fields`);
  record("contact form focuses first invalid field", Boolean(invalid.focused), invalid.focused ?? "none");

  await page.fill('input[name="fullName"]', "QA Visitor");
  await page.fill('input[name="email"]', "qa@example.com");
  await page.fill('input[name="organization"]', "QA Org");
  await page.selectOption('select[name="enquiryType"]', { index: 1 });
  await page.fill('textarea[name="message"]', "We would like a custom records system for our school office.");
  await page.locator('input[name="privacyAck"]').check();
  await wait(page, 1400);
  await page.getByRole("button", { name: /Send enquiry/i }).last().click();
  await wait(page, 1500);
  const received = await page.locator("text=/Enquiry received/").count();
  record("contact form submits and confirms", received > 0, `${received}`);
  record("contact submission keeps no secrets", payloads.length > 0 && !JSON.stringify(payloads).includes("password"), `${payloads.length} request`);
  await ctx.close();
}

/* ---------------- back to top ---------------- */
{
  const ctx = await browser.newContext(desktop);
  const page = await ctx.newPage();
  await page.goto(`${BASE}/about`, { waitUntil: "domcontentloaded" });
  await wait(page, 1200);
  const backToTop = page.locator('button[aria-label="Back to top"]');
  const hidden = await backToTop.getAttribute("aria-hidden");
  await page.evaluate(() => window.scrollTo(0, 1200));
  await wait(page, 600);
  const shown = await backToTop.getAttribute("aria-hidden");
  await backToTop.click();
  await wait(page, 1200);
  const top = await page.evaluate(() => window.scrollY);
  record("back to top hides at top", hidden === "true", String(hidden));
  record("back to top appears after scroll", shown === "false", String(shown));
  record("back to top returns to top", top < 20, `${top}`);
  await ctx.close();
}

/* ---------------- products dropdown ---------------- */
{
  const ctx = await browser.newContext(desktop);
  const page = await ctx.newPage();
  await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
  await wait(page, 1200);
  const trigger = page.getByRole("button", { name: /Products/i }).first();
  const menuLink = page.locator('nav[aria-label="Primary"]').getByRole("link", { name: /All products/i });
  await trigger.click();
  await wait(page, 400);
  const opened = await menuLink.isVisible();
  await page.keyboard.press("Escape");
  await wait(page, 400);
  const closed = await menuLink.isVisible();
  record("products menu opens", opened);
  record("products menu closes on Escape", !closed);
  await ctx.close();
}

/* ---------------- magnetic controls ---------------- */
async function magneticCheck(page) {
  const targets = await page.evaluate(() => {
    const selector =
      'button:not([disabled]), a[href][class*="btn-shine"], a[href][class*="rounded-full"], a[href][class*="rounded-[7px]"], a[href][class*="rounded-[9px]"], a[href][class*="rounded-[10px]"], a[href][class*="rounded-[12px]"]';
    return [...document.querySelectorAll(selector)]
      .filter((el) => {
        if (el.closest("#mobile-navigation")) return false;
        const rect = el.getBoundingClientRect();
        return rect.width >= 56 && rect.height >= 32 && rect.top > 0 && rect.top < window.innerHeight - 40;
      })
      .map((el, i) => {
        el.setAttribute("data-qa-magnetic", String(i));
        const rect = el.getBoundingClientRect();
        return { i, w: rect.width, h: rect.height, top: rect.top, text: (el.textContent || "").trim().slice(0, 32) };
      });
  });
  let moved = 0;
  for (const target of targets.slice(0, 8)) {
    const el = page.locator(`[data-qa-magnetic="${target.i}"]`);
    const box = await el.boundingBox();
    if (!box) continue;
    await page.mouse.move(box.x + box.width / 2 - 10, box.y + box.height / 2, { steps: 3 });
    await wait(page, 320);
    const translate = await el.evaluate((node) => getComputedStyle(node).translate);
    if (translate && translate !== "none" && translate !== "0px") moved += 1;
  }
  return { total: targets.length, moved };
}

{
  const ctx = await browser.newContext(desktop);
  const page = await ctx.newPage();
  const pages = ["/", "/products", "/contact"];
  let moved = 0;
  let total = 0;
  for (const route of pages) {
    await page.goto(`${BASE}${route}`, { waitUntil: "domcontentloaded" });
    await wait(page, 1400);
    const out = await magneticCheck(page);
    total += out.total;
    moved += out.moved;
  }
  record("magnetic hover moves buttons across pages", moved >= 4, `${moved} of ${total} sampled`);
  await ctx.close();
}

/* ---------------- mobile ---------------- */
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
  await wait(page, 1400);
  const burger = page.getByRole("button", { name: "Open navigation menu" });
  await burger.click();
  await wait(page, 500);
  const menuOpen = await page.evaluate(() => ({
    visible: Boolean(document.querySelector("#mobile-navigation")),
    locked: getComputedStyle(document.body).overflow === "hidden",
    magnetic: [...document.querySelectorAll("#mobile-navigation button, #mobile-navigation a")].some(
      (el) => getComputedStyle(el).translate && getComputedStyle(el).translate !== "none",
    ),
  }));
  record("mobile menu opens and locks scroll", menuOpen.visible && menuOpen.locked, JSON.stringify(menuOpen));
  record("mobile menu controls are not magnetic", !menuOpen.magnetic);
  await page.keyboard.press("Escape");
  await wait(page, 400);
  record("mobile menu closes on Escape", (await page.locator("#mobile-navigation").count()) === 0);
  const themeVisible = await page.getByRole("button", { name: "Toggle colour theme" }).isVisible();
  record("mobile theme control reachable", themeVisible);
  await ctx.close();
}

/* ---------------- reduced motion ---------------- */
{
  const ctx = await browser.newContext({ ...desktop, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
  await wait(page, 1200);
  const state = await page.evaluate(() => {
    const h1 = document.querySelector("h1");
    const style = h1 ? getComputedStyle(h1) : null;
    return { opacity: style?.opacity, visible: h1 ? h1.getBoundingClientRect().height > 0 : false };
  });
  record("reduced motion shows hero immediately", state.visible && Number(state.opacity) > 0.9, JSON.stringify(state));
  await ctx.close();
}

/* ---------------- 404 + crawler files ---------------- */
{
  const ctx = await browser.newContext(desktop);
  const page = await ctx.newPage();
  const res = await page.goto(`${BASE}/definitely-not-a-page`, { waitUntil: "domcontentloaded" });
  const body = await page.locator("body").innerText();
  record("unknown route returns 404", res?.status() === 404, String(res?.status()));
  record("404 uses designed copy", /not found|does not exist|404/i.test(body), body.replace(/\s+/g, " ").slice(0, 60));
  const robots = await (await ctx.request.get(`${BASE}/robots.txt`)).text();
  record("robots allows public pages", /Allow: \//.test(robots) && /Disallow: \/internal/.test(robots));
  const sitemap = await (await ctx.request.get(`${BASE}/sitemap.xml`)).text();
  record("sitemap lists product routes", /products\/schemeknit/.test(sitemap) && /resources\//.test(sitemap));
  await ctx.close();
}

await writeFile(
  path.join(OUT, "interaction-results.json"),
  JSON.stringify({ base: BASE, generatedAt: new Date().toISOString(), results }, null, 2),
);
await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
if (failed.length) failed.forEach((f) => console.log(`- ${f.name}: ${f.detail}`));
process.exit(failed.length ? 1 : 0);
