import { chromium } from "playwright";
import { writeFileSync } from "node:fs";

const base = process.argv[2] ?? "https://bloomcoretech.com";
const routes = [
  "/",
  "/about",
  "/contact",
  "/founder",
  "/products",
  "/products/schemeknit",
  "/products/maacash",
  "/products/tillproof",
  "/services",
  "/work",
  "/resources",
  "/resources/scheme-of-learning-to-weekly-lesson-plans",
  "/privacy",
];
const results = [];
const pause = () => new Promise((resolve) => setTimeout(resolve, 250));

async function record(name, ok, detail) {
  results.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}  — ${detail}`);
}

for (const route of routes) {
  const response = await fetch(base + route);
  const html = await response.text();
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1] ?? "";
  await record(
    `${route} serves its page`,
    response.status === 200 && Boolean(title) && canonical.startsWith(base),
    `${response.status} · ${title.slice(0, 48)} · ${canonical}`,
  );
  await pause();
}

for (const route of ["/robots.txt", "/sitemap.xml"]) {
  const response = await fetch(base + route);
  await record(`${route} available`, response.status === 200, String(response.status));
  await pause();
}

const guarded = await fetch(`${base}/api/internal/leads`, { redirect: "manual" });
await record(
  "internal API fails closed",
  guarded.status === 401 || guarded.status === 302,
  `${guarded.status} (302 = Cloudflare Access login challenge)`,
);

const validation = await fetch(`${base}/api/enquiries`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({}),
});
const validationBody = await validation.text();
await record(
  "enquiry endpoint validates without writing",
  validation.status === 422 && validationBody.includes("errors"),
  `${validation.status} · errors present: ${validationBody.includes("errors")}`,
);

const browser = await chromium.launch({ channel: "chrome" });
for (const theme of ["dark", "light"]) {
  const ctx = await browser.newContext({ colorScheme: theme });
  await ctx.addInitScript((value) => window.localStorage.setItem("bloomcore-theme", value), theme);
  const page = await ctx.newPage();
  await page.goto(base + "/", { waitUntil: "load" });
  await page.waitForTimeout(1500);
  const keepOff = page.getByRole("button", { name: "Keep off" });
  if (await keepOff.isVisible().catch(() => false)) await keepOff.click();
  const quick = page.locator("form").filter({ has: page.locator("#quick-enquiry-type") });
  await quick.locator('button[type="submit"]').click();
  const message = await quick.locator('[role="alert"]').first().textContent();
  await record(`quick enquiry validation (${theme})`, Boolean(message?.trim()), message?.trim() ?? "no message");
  await ctx.close();
}
await browser.close();

writeFileSync(
  "docs/qa/release-readiness/production-smoke-results.json",
  `${JSON.stringify({ base, generatedAt: new Date().toISOString(), results }, null, 2)}\n`,
);
const failed = results.filter((item) => !item.ok);
console.log(`production smoke: ${results.length - failed.length}/${results.length} PASS`);
process.exitCode = failed.length ? 1 : 0;
