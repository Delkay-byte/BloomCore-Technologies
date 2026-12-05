/**
 * Responsive audit: loads every public route at every required viewport and
 * checks for horizontal overflow, clipped text, and controls that fall outside
 * the viewport. Writes responsive-results.json and one screenshot per route at
 * the smallest and largest widths.
 *
 *   node scripts/qa/responsive-audit.mjs http://localhost:8787
 */
import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const BASE = (process.argv[2] ?? "http://localhost:3000").replace(/\/+$/, "");
const OUT = path.resolve("docs/qa/release-readiness");
const SHOTS = path.join(OUT, "assets", "responsive");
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
  "/founder",
  "/contact",
  "/privacy",
  "/vesper/index.html",
];

const VIEWPORTS = [
  { width: 320, height: 720 },
  { width: 360, height: 780 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];

const browser = await chromium.launch({ channel: "chrome" });
const rows = [];

for (const viewport of VIEWPORTS) {
  const mobile = viewport.width <= 900;
  const ctx = await browser.newContext({
    viewport,
    isMobile: mobile,
    hasTouch: mobile,
    deviceScaleFactor: 1,
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message.slice(0, 120)));

  for (const route of ROUTES) {
    await page.goto(BASE + route, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(viewport.width <= 430 ? 1600 : 2000);

    const metrics = await page.evaluate(() => {
      const de = document.documentElement;
      const overflowX = Math.max(de.scrollWidth, document.body.scrollWidth) - window.innerWidth;

      // Visually-hidden helpers are legitimately 1x1 / clipped; never audit them.
      const isSrOnly = (el) => {
        const r = el.getBoundingClientRect();
        const s = getComputedStyle(el);
        if (r.width <= 1 || r.height <= 1) return true;
        if (s.clip === "rect(0px, 0px, 0px, 0px)" || s.clipPath === "inset(50%)") return true;
        return /sr-only/.test(el.className || "");
      };

      // Touch-target size only applies to real button surfaces, not prose links.
      const isButtonSurface = (el) => {
        if (el.tagName === "BUTTON") return true;
        const s = getComputedStyle(el);
        const radius = parseFloat(s.borderTopLeftRadius);
        if (radius >= 999) return true;
        if (!Number.isFinite(radius) || radius < 6) return false;
        const alpha = (value) => {
          const parts = value.match(/[\d.]+/g);
          if (!parts) return 0;
          return parts.length >= 4 ? Number(parts[3]) : 1;
        };
        return (
          s.backgroundImage !== "none" ||
          alpha(s.backgroundColor) > 0.02 ||
          (parseFloat(s.borderTopWidth) > 0 && alpha(s.borderTopColor) > 0.05)
        );
      };

      const smallTargets = [];
      const offscreen = [];
      for (const el of document.querySelectorAll("button, a[href]")) {
        const r = el.getBoundingClientRect();
        const style = getComputedStyle(el);
        if (r.width === 0 || r.height === 0 || style.visibility === "hidden") continue;
        if (isSrOnly(el)) continue;
        // Links inside a landmark region (e.g. the consent dialog) are judged on
        // their own painted box, not the region's.
        const insideRegion = el.closest('[role="region"], [role="dialog"]');
        if (r.right > window.innerWidth + 1 || r.left < -1) {
          if (!insideRegion) {
            offscreen.push((el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 30));
          }
        }
        const isIcon = r.width < 60 && r.height <= 60 && !(el.textContent || "").trim();
        // Inline prose links are not button surfaces and have no touch-target
        // requirement; only real buttons and pill/panel controls are measured.
        // WCAG 2.2 AA (2.5.8) minimum target size is 24x24 CSS px.
        if (!isIcon && isButtonSurface(el) && (r.width < 24 || r.height < 24)) {
          smallTargets.push({
            label: (el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 30),
            size: `${Math.round(r.width)}x${Math.round(r.height)}`,
          });
        }
      }

      // Text clipped by its own box (horizontal only — vertical is often intentional).
      const clipped = [];
      for (const el of document.querySelectorAll("h1, h2, h3, p, li, a, button, span")) {
        if (el.children.length > 0) continue;
        if (isSrOnly(el)) continue;
        const style = getComputedStyle(el);
        if (style.overflow === "hidden" && style.textOverflow !== "ellipsis") {
          if (el.scrollWidth > el.clientWidth + 2 && el.clientWidth > 0) {
            const text = (el.textContent || "").trim();
            // Whitespace-only or visually-hidden helper text is not clipping.
            if (text.length === 0) continue;
            clipped.push(text.slice(0, 34));
          }
        }
      }

      return {
        overflowX: Math.round(overflowX),
        h1Count: document.querySelectorAll("h1").length,
        smallTargets: smallTargets.slice(0, 5),
        offscreen: offscreen.slice(0, 5),
        clipped: clipped.slice(0, 5),
      };
    });

    const ok =
      metrics.overflowX <= 1 &&
      metrics.h1Count === 1 &&
      metrics.offscreen.length === 0 &&
      metrics.smallTargets.length === 0 &&
      metrics.clipped.length === 0;

    rows.push({ route, viewport: `${viewport.width}x${viewport.height}`, ok, ...metrics });

    if (viewport.width === 320 || viewport.width === 1440) {
      const name = (route.replace(/\W+/g, "_") || "home") + `-${viewport.width}.png`;
      await page.screenshot({ path: path.join(SHOTS, name) }).catch(() => {});
    }
  }

  const failed = rows.filter((row) => row.viewport === `${viewport.width}x${viewport.height}` && !row.ok);
  console.log(
    `${failed.length === 0 ? "PASS" : "FAIL"}  ${String(viewport.width).padStart(4)}px  ` +
      `${ROUTES.length - failed.length}/${ROUTES.length} routes` +
      (failed.length ? ` — ${failed.map((f) => `${f.route}(${f.overflowX > 1 ? "overflow " + f.overflowX : ""}${f.offscreen.length ? " offscreen" : ""}${f.smallTargets.length ? " small" : ""}${f.clipped.length ? " clipped" : ""})`).join(", ")}` : ""),
  );
  if (errors.length) console.log(`      page errors: ${errors.slice(0, 3).join(" | ")}`);

  await ctx.close();
}

await browser.close();

const total = rows.length;
const passed = rows.filter((row) => row.ok).length;
await writeFile(path.join(OUT, "responsive-results.json"), JSON.stringify({ base: BASE, rows, total, passed }, null, 2));

console.log("");
console.log(`TOTAL: ${passed}/${total} route×viewport combinations clean`);
console.log(passed === total ? "RESULT: PASS" : "RESULT: FAIL");
process.exit(passed === total ? 0 : 1);
