/**
 * Release QA: crawls every public route in a real browser, records SEO,
 * accessibility and layout evidence, then checks every internal link.
 *
 * Usage: node scripts/qa/release-qa.mjs [baseURL]
 * Writes docs/qa/release-readiness/qa-results.json and screenshots.
 */
import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const BASE = (process.argv[2] ?? "http://localhost:8787").replace(/\/+$/, "");
const OUT = path.resolve("docs/qa/release-readiness");
const SHOTS = path.join(OUT, "assets");
await mkdir(SHOTS, { recursive: true });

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
  "/resources/mobile-money-business-recordkeeping",
  "/resources/electrical-shop-stock-control",
  "/founder",
  "/contact",
  "/privacy",
  "/vesper/index.html",
];

const results = [];
const record = (route, name, ok, detail = "") => {
  results.push({ route, name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${route}  ${name}${detail ? "  — " + detail : ""}`);
};

const browser = await chromium.launch({ channel: "chrome" });
const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

const consoleErrors = [];
const failedRequests = [];

async function inspect(page, route, label) {
  const data = await page.evaluate(() => {
    const text = (el) => (el?.textContent ?? "").replace(/\s+/g, " ").trim();
    const meta = (name) => document.querySelector(`meta[name="${name}"]`)?.content ?? "";
    const prop = (p) => document.querySelector(`meta[property="${p}"]`)?.content ?? "";
    const ids = [...document.querySelectorAll("[id]")].map((el) => el.id);
    const duplicates = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
    const jsonLd = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => {
      try {
        JSON.parse(s.textContent ?? "");
        return { ok: true };
      } catch (error) {
        return { ok: false, error: String(error) };
      }
    });
    const images = [...document.querySelectorAll("img")].filter((img) => !img.hasAttribute("alt"));
    const unnamedLinks = [...document.querySelectorAll("a[href]")].filter((a) => {
      const name = (a.getAttribute("aria-label") || text(a)).trim();
      return !name;
    });
    const unnamedButtons = [...document.querySelectorAll("button")].filter((b) => {
      const name = (b.getAttribute("aria-label") || text(b)).trim();
      return !name;
    });
    const unlabelledFields = [...document.querySelectorAll("input, textarea, select")].filter((el) => {
      if (el.type === "hidden" || el.tabIndex < 0) return false;
      if (el.getAttribute("aria-label") || el.getAttribute("aria-labelledby")) return false;
      if (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`)) return false;
      return !el.closest("label");
    });
    return {
      title: document.title,
      lang: document.documentElement.lang,
      description: meta("description"),
      robots: meta("robots"),
      canonical: document.querySelector('link[rel="canonical"]')?.href ?? "",
      ogTitle: prop("og:title"),
      ogDescription: prop("og:description"),
      ogImage: prop("og:image"),
      twitterCard: meta("twitter:card"),
      h1: [...document.querySelectorAll("h1")].map(text),
      duplicates,
      jsonLd,
      images: images.map((img) => img.getAttribute("src") ?? ""),
      unnamedLinks: unnamedLinks.map((a) => a.getAttribute("href") ?? ""),
      unnamedButtons: unnamedButtons.map((b) => b.className.slice(0, 40)),
      unlabelledFields: unlabelledFields.map((el) => el.name || el.id || el.tagName),
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      bodyText: text(document.body).slice(0, 200),
    };
  });

  const standalone = route === "/vesper/index.html";
  // Canonicals always point at the production origin, whatever host serves the preview.
  const expectCanonical = `https://bloomcoretech.com${route === "/" ? "/" : route}`;
  record(route, `${label} title`, data.title.length > 0, data.title);
  if (!standalone) {
    record(route, `${label} description`, data.description.length >= 50 && data.description.length <= 320, `${data.description.length} chars`);
  }
  record(route, `${label} one h1`, data.h1.length === 1, data.h1.join(" | ").slice(0, 90));
  record(route, `${label} lang`, data.lang === "en", data.lang);
  if (!standalone) {
    record(route, `${label} canonical`, data.canonical === expectCanonical, data.canonical);
    record(route, `${label} og tags`, Boolean(data.ogTitle && data.ogDescription && data.ogImage), `${data.ogTitle.slice(0, 40)} / ${data.ogImage.slice(0, 40)}`);
  }
  record(route, `${label} json-ld`, data.jsonLd.every((x) => x.ok), `${data.jsonLd.length} blocks`);
  record(route, `${label} no duplicate ids`, data.duplicates.length === 0, data.duplicates.join(","));
  record(route, `${label} images alt`, data.images.length === 0, data.images.join(","));
  record(route, `${label} links named`, data.unnamedLinks.length === 0, data.unnamedLinks.join(","));
  record(route, `${label} buttons named`, data.unnamedButtons.length === 0, data.unnamedButtons.join(","));
  record(route, `${label} fields labelled`, data.unlabelledFields.length === 0, data.unlabelledFields.join(","));
  record(route, `${label} no horizontal overflow`, data.scrollWidth <= data.clientWidth + 2, `${data.scrollWidth}/${data.clientWidth}`);

  return data;
}

const internalLinks = new Set();

for (const route of ROUTES) {
  const page = await desktop.newPage();
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(`${route}: ${message.text()}`);
  });
  page.on("pageerror", (error) => consoleErrors.push(`${route}: pageerror ${error}`));
  page.on("response", (response) => {
    if (response.status() >= 400 && response.url().startsWith(BASE)) {
      failedRequests.push(`${route}: ${response.status()} ${response.url()}`);
    }
  });

  const response = await page.goto(`${BASE}${route}`, { waitUntil: "domcontentloaded", timeout: 45000 });
  record(route, "status 200", response?.status() === 200, String(response?.status()));
  await page.waitForTimeout(1800);
  const data = await inspect(page, route, "desktop");
  if (data.scrollWidth > data.clientWidth + 2) {
    await page.screenshot({ path: path.join(SHOTS, `${route.replace(/\W+/g, "_") || "home"}-overflow-1440.png`), fullPage: false });
  }
  if (route === "/" || route === "/contact" || route === "/products" || route === "/vesper/index.html") {
    await page.screenshot({ path: path.join(SHOTS, `${route.replace(/\W+/g, "_") || "home"}-1440.png`), fullPage: false });
  }

  const hrefs = await page.evaluate(() =>
    [...document.querySelectorAll("a[href]")]
      .map((a) => a.getAttribute("href") ?? "")
      .filter((href) => href.startsWith("/") && !href.startsWith("//")),
  );
  hrefs.forEach((href) => internalLinks.add(href.split("#")[0] || "/"));
  await page.close();

  const mpage = await mobile.newPage();
  mpage.on("pageerror", (error) => consoleErrors.push(`${route} mobile: pageerror ${error}`));
  const mresponse = await mpage.goto(`${BASE}${route}`, { waitUntil: "domcontentloaded", timeout: 45000 });
  record(route, "mobile status 200", mresponse?.status() === 200, String(mresponse?.status()));
  await mpage.waitForTimeout(1400);
  const m = await mpage.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    h1: document.querySelectorAll("h1").length,
  }));
  record(route, "mobile no horizontal overflow", m.scrollWidth <= m.clientWidth + 2, `${m.scrollWidth}/${m.clientWidth}`);
  record(route, "mobile one h1", m.h1 === 1, String(m.h1));
  if (route === "/" || route === "/contact" || route === "/vesper/index.html") {
    await mpage.screenshot({ path: path.join(SHOTS, `${route.replace(/\W+/g, "_") || "home"}-390.png`), fullPage: false });
  }
  await mpage.close();
}

/* ---------- internal link crawl ---------- */
const request = desktop.request;
const broken = [];
for (const href of [...internalLinks].sort()) {
  if (href.startsWith("/_next/") || href.startsWith("/api/")) continue;
  try {
    const res = await request.get(`${BASE}${href}`, { maxRedirects: 5, timeout: 20000 });
    if (res.status() >= 400) broken.push(`${res.status()} ${href}`);
  } catch (error) {
    broken.push(`ERR ${href} ${String(error).slice(0, 60)}`);
  }
}
record("/", "internal links resolve", broken.length === 0, broken.slice(0, 12).join(" | "));

/* ---------- known surfaces ---------- */
{
  const page = await desktop.newPage();
  const res = await page.goto(`${BASE}/this-route-does-not-exist`, { waitUntil: "domcontentloaded" });
  record("/404", "unknown route returns 404", res?.status() === 404, String(res?.status()));
  const text = await page.locator("body").innerText();
  record("/404", "designed 404 copy", /does not exist|not found|404/i.test(text), text.slice(0, 70));
  await page.close();
}

record("console", "no console or page errors", consoleErrors.length === 0, consoleErrors.slice(0, 8).join(" | "));
record("network", "no same-origin 4xx/5xx responses", failedRequests.length === 0, failedRequests.slice(0, 8).join(" | "));

await writeFile(
  path.join(OUT, "qa-results.json"),
  JSON.stringify({ base: BASE, generatedAt: new Date().toISOString(), results }, null, 2),
);

await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
if (failed.length) {
  console.log("FAILED:");
  failed.forEach((f) => console.log(`- ${f.route} ${f.name}: ${f.detail}`));
}
process.exit(failed.length ? 1 : 0);
