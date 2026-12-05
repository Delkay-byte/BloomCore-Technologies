import { chromium } from "playwright";

const BASE = "http://localhost:3000/vesper/index.html";
const results = [];
const check = (name, ok, detail = "") => {
  results.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? "  — " + detail : ""}`);
};

const browser = await chromium.launch({ channel: "chrome" });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
const errors = [];
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
page.on("pageerror", (e) => errors.push(String(e)));
await page.goto(BASE, { waitUntil: "domcontentloaded" });
await page.waitForTimeout(2600);

check("title", (await page.title()) === "Vesper.ai — Operational AI Infrastructure", await page.title());
check("black body", (await page.evaluate(() => getComputedStyle(document.body).backgroundColor)) === "rgb(0, 0, 0)");
check("one viewport height", (await page.evaluate(() => document.documentElement.scrollHeight)) <= 844 + 2, String(await page.evaluate(() => document.documentElement.scrollHeight)));

const burger = page.locator(".burger");
check("burger visible", await burger.isVisible());
check("burger label Open", (await burger.getAttribute("aria-label")) === "Open menu", await burger.getAttribute("aria-label"));

const nav = page.locator("#site-nav");
check("nav hidden initially", (await nav.evaluate((el) => getComputedStyle(el).visibility)) === "hidden");

await burger.click();
await page.waitForTimeout(350);
check("menu opens", await page.evaluate(() => document.body.classList.contains("menu-open")));
check("aria-expanded true", (await burger.getAttribute("aria-expanded")) === "true");
check("aria-label Close", (await burger.getAttribute("aria-label")) === "Close menu", await burger.getAttribute("aria-label"));
check("nav visible", (await nav.evaluate((el) => getComputedStyle(el).visibility)) === "visible");
check("body locked", (await page.evaluate(() => getComputedStyle(document.body).overflow)) === "hidden");

await page.keyboard.press("Escape");
await page.waitForTimeout(350);
check("escape closes", !(await page.evaluate(() => document.body.classList.contains("menu-open"))));
check("aria-expanded false", (await burger.getAttribute("aria-expanded")) === "false");

await burger.click();
await page.waitForTimeout(350);
await page.locator('#site-nav a[href="#benefits"]').click();
await page.waitForTimeout(350);
check("nav click closes", !(await page.evaluate(() => document.body.classList.contains("menu-open"))));

await burger.click();
await page.waitForTimeout(350);
await page.setViewportSize({ width: 1200, height: 800 });
await page.waitForTimeout(400);
check("resize closes", !(await page.evaluate(() => document.body.classList.contains("menu-open"))));
check("burger hidden desktop", !(await burger.isVisible()));

const video = await page.evaluate(() => {
  const v = document.querySelector("video");
  return { paused: v.paused, t: v.currentTime, ready: v.readyState, w: v.videoWidth, h: v.videoHeight };
});
check("hero video loaded", video.ready >= 2 && video.w > 0, JSON.stringify(video));
check("hero video playing", video.paused === false, JSON.stringify(video));
check("no console errors", errors.length === 0, errors.join(" | "));

await page.screenshot({ path: "docs/qa/release-readiness/assets/vesper-mobile.png", fullPage: true });

await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length ? 1 : 0);
