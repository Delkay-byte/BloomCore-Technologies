import { chromium } from "playwright";

const BASE = process.argv[2] ?? "http://localhost:3100";
const browser = await chromium.launch({ channel: "chrome" });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

const checks = [];
const check = (name, ok, detail = "") => {
  checks.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? "  — " + detail : ""}`);
};

// --- 1. SchemeKnit application link opens the real application ---
await page.goto(BASE + "/products/schemeknit", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(2000);

const btn = page.getByRole("link", { name: /Visit SchemeKnit/ }).first();
const href = await btn.getAttribute("href");
const target = await btn.getAttribute("target");
const rel = await btn.getAttribute("rel");
check("SchemeKnit CTA href", href === "https://schemeknit.bloomcoretech.com/", href ?? "(null)");
check("SchemeKnit CTA target=_blank", target === "_blank", target ?? "(null)");
check("SchemeKnit CTA rel noopener", /noopener/.test(rel ?? ""), rel ?? "(null)");

const popups = [];
ctx.on("page", (p) => popups.push(p));
await btn.click();
// The destination is an external origin; allow for a cold CDN first byte.
await page.waitForTimeout(6000);
if (popups.length > 0) {
  const popup = popups[popups.length - 1];
  await popup.waitForLoadState("domcontentloaded").catch(() => {});
  const url = popup.url();
  check("SchemeKnit click opens application", /schemeknit\.bloomcoretech\.com/.test(url), url);
  await popup.close();
} else {
  check("SchemeKnit click opens application", false, "no popup opened");
}

// --- 2. MaaCash application link ---
await page.goto(BASE + "/products/maacash", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(2000);
const maa = page.getByRole("link", { name: /^Visit MaaCash/ }).first();
const maaHref = await maa.getAttribute("href");
check("MaaCash CTA href", /maacash\.bloomcoretech\.com/.test(maaHref ?? ""), maaHref ?? "(null)");

// --- 3. TillProof must not offer a production app (still in development) ---
await page.goto(BASE + "/products/tillproof", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(2000);
const tillLinks = await page.evaluate(() => {
  const out = [];
  for (const el of document.querySelectorAll("a[href]")) {
    const text = (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 60);
    const href = el.getAttribute("href") || "";
    if (/tillproof\..*bloomcoretech|app\.|login|sign.?in/i.test(href) && /tillproof|open|visit/i.test(text + href)) {
      out.push({ text, href });
    }
  }
  return out;
});
check(
  "TillProof exposes no production application link",
  !tillLinks.some((l) => /^https:\/\/[a-z0-9-]*tillproof/i.test(l.href) && !/mailto|tel/i.test(l.href)),
  tillLinks.length ? JSON.stringify(tillLinks) : "no application links",
);

// --- 4. Every interactive element is reachable by the pointer (nothing overlays it) ---
// The back-to-top control fades in over 300ms, so settle before sampling.
await page.waitForTimeout(600);
const blocked = await page.evaluate(() => {
  const out = [];
  for (const el of document.querySelectorAll("button, a[href]")) {
    const r = el.getBoundingClientRect();
    if (r.width < 24 || r.height < 20) continue;
    if (r.top < 0 || r.bottom > innerHeight) continue;
    const style = getComputedStyle(el);
    if (style.pointerEvents === "none" || Number(style.opacity) === 0) continue;
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    if (!hit) continue;
    if (hit === el || el.contains(hit) || hit.contains(el)) continue;
    // Ancestors legitimately paint over a child's box edge; only flag a
    // non-ancestor that is not part of the control's own subtree.
    if (el.contains(hit.closest("button, a[href]"))) continue;
    out.push({
      control: (el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 34),
      coveredBy: hit.tagName + "." + (hit.className || "").toString().slice(0, 48),
    });
  }
  return out;
});
check(
  "no control is covered by another element",
  blocked.length === 0,
  blocked.length ? JSON.stringify(blocked.slice(0, 5)) : "all clear",
);

await browser.close();
const ok = checks.every((c) => c.ok);
console.log("\nRESULT: " + (ok ? "PASS" : "FAIL"));
process.exit(ok ? 0 : 1);
