/**
 * Interaction verification: drives each interactive feature in a real browser
 * and asserts on observable DOM state. Prints PASS/FAIL per check.
 */
import { chromium } from "playwright";

const BASE = process.argv[2] ?? "http://localhost:3000";
const results = [];
const check = (name, ok, detail = "") => {
  results.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? "  — " + detail : ""}`);
};

const browser = await chromium.launch({ channel: "chrome" });

/* ---------- desktop: cursor, magnetic, particles, word reveal, nav ---------- */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(3500);

  // 1. Particle field canvas is painted (non-transparent pixels) and moving.
  const particlePainted = await page.evaluate(() => {
    const c = document.querySelector("canvas");
    if (!c) return { ok: false, why: "no canvas" };
    const g = c.getContext("2d");
    const x = Math.max(0, Math.floor(c.width * 0.15));
    const y = Math.max(0, Math.floor(c.height * 0.35));
    const w = Math.max(1, Math.min(800, c.width - x));
    const h = Math.max(1, Math.min(400, c.height - y));
    const d = g.getImageData(x, y, w, h).data;
    let lit = 0;
    for (let i = 3; i < d.length; i += 4) if (d[i] > 0) lit++;
    return { ok: lit > 50, why: `${lit} lit px` };
  });
  check("particle field paints", particlePainted.ok, particlePainted.why);

  const particleMoves = await page.evaluate(async () => {
    const c = document.querySelector("canvas");
    const g = c.getContext("2d");
    const x = Math.max(0, Math.floor(c.width * 0.2));
    const y = Math.max(0, Math.floor(c.height * 0.4));
    const w = Math.max(1, Math.min(600, c.width - x));
    const h = Math.max(1, Math.min(300, c.height - y));
    const sig = () => {
      const d = g.getImageData(x, y, w, h).data;
      let s = 0;
      for (let i = 0; i < d.length; i += 32) s = (s + d[i] * 3 + d[i + 1] * 5 + d[i + 2] * 7 + d[i + 3]) % 1000000007;
      return s;
    };
    const a = sig();
    await new Promise((r) => setTimeout(r, 900));
    return { moved: sig() !== a, a };
  });
  check("particle field animates without pointer input", particleMoves.moved, `sig=${particleMoves.a}`);

  // 2. Cursor aura installed and tracking.
  const auraInstalled = await page.evaluate(
    () =>
      document.documentElement.classList.contains("bloom-cursor-active") &&
      !!document.querySelector(".bloom-cursor-ring"),
  );
  check("cursor aura installed (desktop, motion allowed)", auraInstalled);

  await page.mouse.move(700, 400);
  await page.waitForTimeout(400);
  const auraMoved = await page.evaluate(() => {
    const el = document.querySelector(".bloom-cursor-ring");
    if (!el) return { ok: false };
    const t = el.style.transform || "";
    const m = t.match(/translate3d\(([-\d.]+)px, ([-\d.]+)px/);
    return { ok: !!m && Math.abs(Number(m[1]) - 700) < 40 && Math.abs(Number(m[2]) - 400) < 40, t };
  });
  check("cursor aura follows pointer", auraMoved.ok, auraMoved.t?.slice(0, 52));

  // 3. Aura grows over an interactive element (the hero's magnetic CTA).
  const cta = page.getByRole("link", { name: "Explore our work" }).first();
  const box = await cta.boundingBox();
  if (box) {
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.waitForTimeout(500);
    const active = await page.evaluate(() => {
      const el = document.querySelector(".bloom-cursor-ring");
      return { active: el?.dataset.state === "active", transform: el?.style.transform ?? "" };
    });
    check("aura enlarges over a primary CTA", active.active, active.transform.slice(0, 46));
  }

  // 4. Magnetic: every button surface translates toward the pointer.
  const magneticTargets = [
    page.getByRole("link", { name: "Explore our work" }).first(),
    page.getByRole("link", { name: "View products" }).first(),
  ];
  let magneticOk = 0;
  for (const target of magneticTargets) {
    const box = await target.boundingBox().catch(() => null);
    if (!box) continue;
    await page.mouse.move(8, 8);
    await page.waitForTimeout(120);
    await page.mouse.move(box.x + box.width * 0.9, box.y + box.height * 0.5, { steps: 4 });
    await page.waitForTimeout(600);
    const shifted = await target.evaluate((el) => el.style.translate);
    if (shifted && shifted !== "0px 0px") magneticOk++;
  }
  check("magnetic hover applies to multiple buttons", magneticOk >= 2, `${magneticOk} moved`);

  // 5. Spotlight variables written inside a marked section.
  await page.locator("#engineering").scrollIntoViewIfNeeded().catch(() => {});
  await page.waitForTimeout(700);
  const engBox = await page.locator("#engineering").boundingBox();
  if (engBox) {
    await page.mouse.move(engBox.x + engBox.width * 0.4, engBox.y + engBox.height * 0.5, { steps: 6 });
    await page.waitForTimeout(500);
  }
  const spot = await page.evaluate(() => {
    const s = document.querySelector("#engineering[data-spotlight]");
    return s ? { o: s.style.getPropertyValue("--spot-o"), x: s.style.getPropertyValue("--spot-x") } : null;
  });
  check("cursor spotlight activates in a marked section", spot?.o === "1", JSON.stringify(spot));

  // 6. Navbar glass kicks in after scroll (from the top of the page).
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(600);
  const before = await page.evaluate(() => document.querySelector("header")?.className ?? "");
  await page.mouse.wheel(0, 500);
  await page.waitForTimeout(700);
  const after = await page.evaluate(() => document.querySelector("header")?.className ?? "");
  check("navbar becomes glass after scroll", !before.includes("glass-bar") && after.includes("glass-bar"), after.slice(0, 60));

  // 7. Product dropdown opens by click and closes on Escape.
  await page.mouse.wheel(0, -900);
  await page.waitForTimeout(500);
  const productsBtn = page.getByRole("button", { name: /^Products$/ });
  await productsBtn.click();
  await page.waitForTimeout(350);
  const openCount = await page.locator('a[href="/products/schemeknit"]').count();
  await page.keyboard.press("Escape");
  await page.waitForTimeout(350);
  const closedCount = await page.locator('div.absolute.top-full a[href="/products/schemeknit"]').count();
  check("products dropdown opens and closes on Escape", openCount > 1 && closedCount === 0, `open=${openCount} closed=${closedCount}`);

  // 8. Word reveal starts dim and brightens on scroll (About manifesto).
  await page.goto(BASE + "/about", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1500);
  const dim = await page.evaluate(() => {
    const p = document.querySelector("[data-spotlight] p.font-display span");
    return p ? Number(getComputedStyle(p).opacity) : null;
  });
  await page.evaluate(() => {
    const el = document.querySelectorAll("[data-spotlight]")[0];
    el.scrollIntoView({ block: "center" });
  });
  await page.waitForTimeout(1400);
  const bright = await page.evaluate(() => {
    const spans = [...document.querySelectorAll("[data-spotlight] p.font-display span")];
    return spans.length ? Number(getComputedStyle(spans[0]).opacity) : null;
  });
  check("word reveal dims then brightens (scroll-linked)", dim !== null && bright !== null && dim < 1 && bright > dim, `before=${dim} after=${bright}`);

  await ctx.close();
}

/* ---------- mobile: menu, targets ---------- */
{
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2500);

  const noAura = await page.evaluate(
    () => !document.documentElement.classList.contains("bloom-cursor-active"),
  );
  check("no custom cursor on touch devices", noAura);

  const burger = page.getByRole("button", { name: /Open navigation menu/i });
  await burger.click();
  await page.waitForTimeout(500);
  const menuOpen = await page.locator("#mobile-navigation").count();
  const bodyLocked = await page.evaluate(() => document.body.style.overflow === "hidden");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);
  const menuClosed = await page.locator("#mobile-navigation").count();
  check("mobile menu opens, locks scroll, closes on Escape", menuOpen > 0 && bodyLocked && menuClosed === 0, `open=${menuOpen} locked=${bodyLocked} closed=${menuClosed}`);

  // Interactive target sizes >= 44px.
  const small = await page.evaluate(() => {
    const els = [...document.querySelectorAll("header a, header button")];
    return els
      .map((el) => {
        const r = el.getBoundingClientRect();
        return { tag: el.tagName, label: (el.getAttribute("aria-label") || el.textContent || "").trim().slice(0, 22), w: Math.round(r.width), h: Math.round(r.height) };
      })
      .filter((x) => x.h > 0 && (x.h < 44 || x.w < 44));
  });
  check("header controls meet 44px targets", small.length === 0, JSON.stringify(small.slice(0, 4)));

  await ctx.close();
}

/* ---------- light theme + reduced motion ---------- */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: "light" });
  // The site's own switch persists the theme choice.
  await ctx.addInitScript(() => {
    try {
      localStorage.setItem("bloomcore-theme", "light");
    } catch {}
  });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2200);
  const light = await page.evaluate(() => ({
    theme: document.documentElement.getAttribute("data-theme"),
    bg: getComputedStyle(document.body).backgroundColor,
    fg: getComputedStyle(document.body).color,
  }));
  check(
    "light theme uses warm paper ground",
    light.theme === "light" && light.bg === "rgb(241, 233, 214)",
    `${light.bg} / ${light.fg}`,
  );
  await ctx.close();
}
{
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2200);
  const reduced = await page.evaluate(() => {
    const h1 = document.querySelector("h1");
    const statement = document.querySelector(".blur-rise, .fade-rise");
    return {
      h1Visible: h1 ? getComputedStyle(h1).opacity : null,
      contentVisible: statement ? getComputedStyle(statement).opacity : null,
      aura: document.documentElement.classList.contains("bloom-cursor-active"),
    };
  });
  // Reduced motion keeps all content visible and the pointer visible (the
  // custom cursor stays, easing and the spotlight are disabled).
  check(
    "reduced motion: content fully visible, custom pointer present",
    reduced.h1Visible === "1" && reduced.contentVisible === "1" && reduced.aura,
    JSON.stringify(reduced),
  );
  await ctx.close();
}

await browser.close();

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
