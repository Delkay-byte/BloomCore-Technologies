/**
 * MotionSites-style screenshot + QA harness, adapted from
 * plugins/motionsites-web-builder/skills/motionsites-web-builder/scripts/shoot.py
 * for this Next.js project (Playwright driving real Chrome so WebGL works).
 *
 * Usage:
 *   node scripts/shoot.mjs [--base http://127.0.0.1:3100] [--out docs/report-assets/forest-luxe]
 *                          [--routes /,/about,...] [--widths 1440,768,390] [--full]
 *
 * Writes <route>_<width>.png plus <route>_<width>-fold.png (first viewport) and
 * prints a JSON QA report: console errors, failed requests, broken images,
 * horizontal overflow, loaded fonts, and the H1.
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};
const has = (name) => args.includes(`--${name}`);

const BASE = flag("base", "http://127.0.0.1:3100");
const OUT = path.resolve(flag("out", "docs/report-assets/forest-luxe"));
const ROUTES = flag(
  "routes",
  "/,/about,/products,/products/schemeknit,/products/maacash,/products/tillproof,/services,/work,/resources,/resources/scheme-of-learning-to-weekly-lesson-plans,/founder,/contact,/privacy,/this-page-does-not-exist",
).split(",");
const WIDTHS = flag("widths", "1440,768,390").split(",").map(Number);
const FULL = has("full");
const WAIT = Number(flag("wait", "1800"));
const SCHEME = flag("theme", "dark");

const slug = (route) => (route === "/" ? "home" : route.replace(/^\//, "").replace(/\//g, "-"));

const QA = () => {
  const vw = document.documentElement.clientWidth;
  const overflowing = [...document.querySelectorAll("body *")]
    .filter((el) => {
      const r = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      return r.right > vw + 1 && style.position !== "fixed" && style.display !== "none";
    })
    .slice(0, 6)
    .map((el) => {
      const tag = el.tagName.toLowerCase();
      const cls = typeof el.className === "string" ? `.${el.className.split(" ").slice(0, 2).join(".")}` : "";
      return tag + cls;
    });
  const brokenImages = [...document.images]
    .filter((img) => img.complete && img.naturalWidth === 0)
    .map((img) => img.currentSrc.slice(0, 100));
  const fonts = [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family.replace(/"/g, ""));
  const h1 = document.querySelector("h1");
  const h2s = [...document.querySelectorAll("h2")].length;
  return {
    title: document.title,
    scrollWidth: document.documentElement.scrollWidth,
    viewport: vw,
    horizontalOverflow: document.documentElement.scrollWidth > vw + 1,
    overflowing,
    pageHeight: document.documentElement.scrollHeight,
    brokenImages,
    fontsLoaded: [...new Set(fonts)],
    h1: h1
      ? {
          text: h1.innerText.replace(/\s+/g, " ").slice(0, 90),
          font: getComputedStyle(h1).fontFamily.slice(0, 48),
          size: getComputedStyle(h1).fontSize,
        }
      : null,
    h2Count: h2s,
    theme: document.documentElement.getAttribute("data-theme") ?? "(system)",
    colorScheme: getComputedStyle(document.documentElement).colorScheme,
    bodyBg: getComputedStyle(document.body).backgroundColor,
  };
};

const report = { base: BASE, theme: SCHEME, pages: {} };

/** Close transient overlays (consent panel, help nudge, chat dialog). */
async function dismissOverlays(page) {
  for (const name of ["Keep off", "Close chat", "Dismiss"]) {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      const btn = page.getByRole("button", { name });
      if (!(await btn.count())) break;
      const done = await btn
        .first()
        .click()
        .then(() => true)
        .catch(() => false);
      if (!done) break;
      await page.waitForTimeout(200);
    }
  }
}

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
console.log(`chrome ${browser.version()} → ${BASE}`);

for (const route of ROUTES) {
  const name = slug(route);
  report.pages[name] = {};
  for (const width of WIDTHS) {
    const height = width >= 1024 ? 900 : 844;
    const context = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: 1,
      isMobile: width < 768,
      hasTouch: width < 768,
      colorScheme: SCHEME === "light" ? "light" : "dark",
    });
    const page = await context.newPage();
    const errors = [];
    const failed = [];
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 220));
    });
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 220)));
    page.on("requestfailed", (r) => failed.push(`${r.url().slice(0, 110)} (${r.failure()?.errorText})`));
    page.on("response", (r) => {
      if (r.status() >= 400) failed.push(`${r.url().slice(0, 110)} (HTTP ${r.status()})`);
    });

    await page.goto(BASE + route, { waitUntil: "domcontentloaded", timeout: 60000 });
    try {
      await page.waitForLoadState("networkidle", { timeout: 12000 });
    } catch {
      /* long-polling dev server: fine */
    }
    await page.waitForTimeout(WAIT);

    await dismissOverlays(page);
    await page.waitForTimeout(300);
    await dismissOverlays(page);

    await page.screenshot({ path: path.join(OUT, `${name}_${width}-fold.png`) });
    if (FULL) {
      await page.waitForTimeout(300);
      await dismissOverlays(page);
      await page.screenshot({ path: path.join(OUT, `${name}_${width}.png`), fullPage: true });
    }

    const qa = await page.evaluate(QA);
    qa.consoleErrors = errors.slice(0, 8);
    qa.failedRequests = failed.filter((f) => !f.includes("ERR_ABORTED")).slice(0, 8);
    report.pages[name][width] = qa;
    await context.close();
  }
}

await browser.close();
console.log(JSON.stringify(report, null, 1));
