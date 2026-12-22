import { chromium } from "playwright";
import fs from "node:fs";

const outputDir = process.argv[2] ?? "docs/audits/ink-refinement";
fs.mkdirSync(outputDir, { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
for (const [name, width, height] of [["desktop", 1440, 1000], ["tablet", 900, 1100], ["mobile", 390, 844]]) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.addInitScript(() => {
    window.__longTasks = [];
    new PerformanceObserver(list => {
      for (const entry of list.getEntries()) window.__longTasks.push(Math.round(entry.duration));
    }).observe({ type: "longtask", buffered: true });
  });
  await page.goto("http://localhost:3100/");
  await page.waitForTimeout(1800);
  await page.screenshot({ path: `${outputDir}/${name}-viewport.png` });
  await page.locator(".hero-ink").screenshot({ path: `${outputDir}/${name}-hero.png` });
  await page.locator(".showcase-ink-blogflow").scrollIntoViewIfNeeded();
  await page.locator(".showcase-ink-blogflow").screenshot({ path: `${outputDir}/${name}-blogflow.png` });
  console.log(name, {
    overflow: await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
    canvas: await page.locator("canvas").count(),
    errors,
    maxLongTaskMs: await page.evaluate(() => Math.max(0, ...window.__longTasks)),
    blogflowLinks: await page.getByRole("link", { name: "BlogFlow AI" }).count(),
  });
  await page.close();
}
await browser.close();
