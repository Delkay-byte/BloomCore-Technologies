import { chromium } from "playwright";
import { writeFileSync } from "node:fs";

const base = process.argv[2] ?? "http://localhost:3100";
const browser = await chromium.launch({ channel: "chrome" });
const results = [];

function rgb(value) {
  const match = value.match(/rgba?\(([^)]+)\)/);
  if (!match) return null;
  const parts = match[1].split(/[,/]/).map((part) => Number(part.trim()));
  if (parts.some((part) => Number.isNaN(part))) return null;
  return { r: parts[0], g: parts[1], b: parts[2], a: parts[3] ?? 1 };
}

function luminance({ r, g, b }) {
  const channel = (value) => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrast(a, b) {
  const l1 = luminance(a);
  const l2 = luminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function check(id, colorValue, backgroundValue, route, theme) {
  const fg = rgb(colorValue);
  const bg = rgb(backgroundValue);
  if (!fg || !bg || bg.a !== 1) {
    results.push({ id, route, theme, ok: false, detail: `unresolved colour ${colorValue} on ${backgroundValue}` });
    return;
  }
  const ratio = contrast(fg, bg);
  results.push({
    id,
    route,
    theme,
    ok: ratio >= 4.5,
    detail: `${colorValue} on ${backgroundValue} = ${ratio.toFixed(2)}:1`,
  });
}

for (const theme of ["dark", "light"]) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: theme });
  await ctx.addInitScript((value) => window.localStorage.setItem("bloomcore-theme", value), theme);
  const page = await ctx.newPage();

  await page.goto(`${base}/`, { waitUntil: "networkidle" });
  const quick = await page.evaluate(() => {
    const selectors = ['input[name="fullName"]', 'input[name="email"]', 'textarea[name="message"]', "#quick-enquiry-type"];
    const fields = selectors.map((selector) => {
      const el = document.querySelector(selector);
      const cs = getComputedStyle(el);
      return { selector, color: cs.color, background: cs.backgroundColor };
    });
    const options = [...document.querySelectorAll("#quick-enquiry-type option")].map((el) => {
      const cs = getComputedStyle(el);
      return { label: el.textContent.trim(), color: cs.color, background: cs.backgroundColor };
    });
    const label = document.querySelector('label:has(input[name="fullName"])');
    return {
      fields,
      options,
      label: getComputedStyle(label).color,
      pageBackground: getComputedStyle(document.documentElement).getPropertyValue("--background").trim(),
    };
  });
  for (const field of quick.fields) check(`quick ${field.selector}`, field.color, field.background, "/", theme);
  for (const option of quick.options) check(`quick option "${option.label}"`, option.color, option.background, "/", theme);
  const pageBg = await page.evaluate(() => {
    const probe = document.createElement("div");
    probe.style.color = getComputedStyle(document.documentElement).getPropertyValue("--background").trim();
    document.body.appendChild(probe);
    const value = getComputedStyle(probe).color;
    probe.remove();
    return value;
  });
  check("quick field label", quick.label, pageBg, "/", theme);
  await page.locator("#quick-enquiry-type").scrollIntoViewIfNeeded();
  await page.screenshot({ path: `docs/qa/release-readiness/assets/field-contrast-${theme}-quick.png` });

  await page.goto(`${base}/contact`, { waitUntil: "networkidle" });
  const contact = await page.evaluate(() => {
    const selectors = [
      "#contact-name",
      "#contact-email",
      "#contact-organisation",
      "#contact-phone",
      "#contact-enquiry-type",
      "#contact-product",
      "#contact-message",
      "#contact-preferred",
      "#contact-timeline",
      "#contact-budget",
      "#contact-country",
    ];
    const fields = selectors.map((selector) => {
      const cs = getComputedStyle(document.querySelector(selector));
      return { selector, color: cs.color, background: cs.backgroundColor };
    });
    const options = [...document.querySelectorAll("#contact-enquiry-type option, #contact-product option")].map(
      (el) => {
        const cs = getComputedStyle(el);
        return { label: el.textContent.trim(), color: cs.color, background: cs.backgroundColor };
      },
    );
    return { fields, options };
  });
  for (const field of contact.fields) check(`contact ${field.selector}`, field.color, field.background, "/contact", theme);
  for (const option of contact.options) check(`contact option "${option.label}"`, option.color, option.background, "/contact", theme);
  await page.locator("#contact-enquiry-type").scrollIntoViewIfNeeded();
  await page.screenshot({ path: `docs/qa/release-readiness/assets/field-contrast-${theme}-contact.png` });
  await ctx.close();
}

await browser.close();
const failed = results.filter((item) => !item.ok);
writeFileSync(
  "docs/qa/release-readiness/field-contrast-results.json",
  `${JSON.stringify({ base, generatedAt: new Date().toISOString(), results }, null, 2)}\n`,
);
console.log(`field contrast: ${results.length - failed.length}/${results.length} PASS`);
for (const item of failed) console.log(`FAIL ${item.theme} ${item.route} ${item.id}: ${item.detail}`);
process.exitCode = failed.length ? 1 : 0;
