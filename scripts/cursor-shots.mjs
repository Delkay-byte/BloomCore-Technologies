/**
 * Cursor Aura evidence shots.
 *
 * For each required surface (Warm Sand, white, Deep Forest, Forest Green, a
 * light/dark boundary, a navigation link, a form control and a button) this
 * moves the real mouse to the target and captures a crop around the pointer,
 * in both light and dark themes where relevant. It also records the computed
 * `cursor` of the element under the pointer so the report can prove that text
 * keeps the I-beam and interactive elements keep the pointer while the custom
 * ring is visible.
 *
 *   node scripts/cursor-shots.mjs --base http://127.0.0.1:3200 --out docs/report-assets/forest-signal-final/cursor
 */
import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const argv = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : fallback;
};

const BASE = arg("base", "http://127.0.0.1:3200");
const OUT = path.resolve(arg("out", "docs/report-assets/forest-signal-final/cursor"));
const CROP = { width: 620, height: 460 };

const scenarios = [
  {
    id: "1-warm-sand-dark",
    theme: "dark",
    route: "/",
    note: "Warm Sand background (#D8C19A band)",
    target: { zone: "sand" },
  },
  {
    id: "1b-warm-sand-light",
    theme: "light",
    route: "/about",
    note: "warm-sand paper background (light theme)",
    target: { zone: "paper" },
  },
  {
    id: "2-white-light",
    theme: "light",
    route: "/contact",
    note: "white / near-white surface",
    target: { zone: "white" },
  },
  {
    id: "3-deep-forest-dark",
    theme: "dark",
    route: "/",
    note: "Deep Forest background (#08251D)",
    target: { zone: "deep-forest" },
  },
  {
    id: "4-forest-green-dark",
    theme: "dark",
    route: "/",
    note: "Forest Green background (#123B2C)",
    target: { zone: "forest-green" },
  },
  {
    id: "5-boundary-dark",
    theme: "dark",
    route: "/",
    note: "mixed light/dark boundary (hero → sand)",
    target: { boundaryOf: "sand" },
  },
  {
    id: "5b-boundary-light",
    theme: "light",
    route: "/contact",
    note: "mixed light/dark boundary (paper → forest band)",
    target: { boundaryOf: "accent-band" },
  },
  {
    id: "6-nav-link-dark",
    theme: "dark",
    route: "/",
    note: "navigation link (hover state)",
    target: { navLink: "Services" },
  },
  {
    id: "7-form-control-dark",
    theme: "dark",
    route: "/contact",
    note: "form control",
    target: { selector: "input[type='text'], input" },
  },
  {
    id: "8-button-dark",
    theme: "dark",
    route: "/",
    note: "primary button (hover state)",
    target: { navLink: "Explore our work" },
  },
];

const browser = await chromium.launch({ channel: "chrome" });
console.log(`chrome ${browser.version()} → ${BASE}`);
await mkdir(OUT, { recursive: true });

const report = [];

for (const s of scenarios) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    colorScheme: s.theme === "light" ? "light" : "dark",
  });
  // The site's own theme switch (localStorage → data-theme on <html>).
  await context.addInitScript((theme) => {
    try {
      localStorage.setItem("bloomcore-theme", theme);
    } catch {}
  }, s.theme);
  const page = await context.newPage();
  await page.goto(BASE + s.route, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForLoadState("networkidle", { timeout: 12000 }).catch(() => {});
  await page.waitForTimeout(1800);

  // Dismiss transient overlays so they never cover the test surface.
  for (const name of ["Keep off", "Close chat", "Dismiss"]) {
    const btn = page.getByRole("button", { name });
    if (await btn.count()) await btn.first().click().catch(() => {});
    await page.waitForTimeout(150);
  }

  // Resolve the target point.
  let point = { x: 720, y: 450 };
  const t = s.target;
  if (t.selector) {
    const el = page.locator(t.selector).first();
    await el.scrollIntoViewIfNeeded().catch(() => {});
    await page.waitForTimeout(600);
    const box = await el.boundingBox();
    if (box) {
      point = {
        x: box.x + box.width / 2 + (s.offset?.x ?? 0),
        y: box.y + box.height / 2 + (s.offset?.y ?? 0),
      };
    }
  } else if (t.zone) {
    const el = page.locator(`[data-cursor-zone='${t.zone}']`).first();
    await el.scrollIntoViewIfNeeded().catch(() => {});
    await page.waitForTimeout(600);
    const box = await el.boundingBox();
    if (box) point = { x: box.x + box.width * 0.55, y: box.y + box.height * 0.5 };
  } else if (t.navLink) {
    const el = page.getByRole("link", { name: t.navLink }).first();
    const box = await el.boundingBox();
    if (box) point = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  } else if (t.boundaryOf) {
    const el = page.locator(`[data-cursor-zone='${t.boundaryOf}']`).first();
    await el.scrollIntoViewIfNeeded().catch(() => {});
    await page.waitForTimeout(600);
    const box = await el.boundingBox();
    // Sit exactly on the boundary line: the dark hero above, sand band below.
    if (box) point = { x: box.x + box.width * 0.5, y: box.y };
  }

  // Move the mouse in small steps so pointermove handlers fire.
  const from = { x: 20, y: 20 };
  for (let i = 1; i <= 8; i += 1) {
    await page.mouse.move(from.x + ((point.x - from.x) * i) / 8, from.y + ((point.y - from.y) * i) / 8);
    await page.waitForTimeout(30);
  }
  await page.waitForTimeout(700);

  // What the cursor looks like over this surface.
  const readout = await page.evaluate(({ x, y }) => {
    const el = document.elementFromPoint(x, y);
    const cs = el ? getComputedStyle(el) : null;
    return {
      element: el ? el.tagName.toLowerCase() + (el.className && typeof el.className === "string" ? "." + el.className.split(" ").slice(0, 2).join(".") : "") : "(none)",
      cursor: cs ? cs.cursor : "(none)",
      background: cs ? cs.backgroundColor : "(none)",
      bloomCursorActive: document.documentElement.classList.contains("bloom-cursor-active"),
      bodyCursor: getComputedStyle(document.body).cursor,
      dataTheme: document.documentElement.getAttribute("data-theme"),
      reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    };
  }, point);

  const clip = {
    x: Math.max(0, Math.round(point.x - CROP.width / 2)),
    y: Math.max(0, Math.round(point.y - CROP.height / 2)),
    width: CROP.width,
    height: CROP.height,
  };
  const file = `${s.id}-${s.theme}.png`;
  // Capture the full viewport (fixed layers composite correctly there) and
  // record the exact pointer position; the crop is cut from this afterwards.
  await mkdir(path.join(OUT, "_raw"), { recursive: true });
  await page.screenshot({ path: path.join(OUT, "_raw", file) });

  report.push({ ...s, point, readout, file, clip });
  console.log(`${file.padEnd(28)} ${s.note.padEnd(30)} cursor=${readout.cursor} bloom-active=${readout.bloomCursorActive}`);
  await context.close();
}

await browser.close();
await writeFile(path.join(OUT, "cursor-qa.json"), JSON.stringify(report, null, 2), "utf8");
console.log(JSON.stringify(report, null, 2));