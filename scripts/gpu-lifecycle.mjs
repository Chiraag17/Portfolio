import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const browser = await chromium.launch({ channel: "msedge", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.addInitScript(() => {
  window.gpuAudit = { created: 0, lost: 0, draws: 0 };
  const getContext = HTMLCanvasElement.prototype.getContext;
  const seen = new WeakSet();
  HTMLCanvasElement.prototype.getContext = function(type, ...args) {
    const context = getContext.call(this, type, ...args);
    if (context && type.includes("webgl") && !seen.has(context)) {
      seen.add(context);
      window.gpuAudit.created++;
      this.addEventListener("webglcontextlost", () => window.gpuAudit.lost++);
      for (const method of ["drawElements", "drawArrays"]) {
        const draw = context[method].bind(context);
        context[method] = (...parameters) => { window.gpuAudit.draws++; return draw(...parameters); };
      }
    }
    return context;
  };
});
await page.goto("http://localhost:3100");
await page.waitForSelector("[data-ready]");
const results = [];
for (let cycle = 0; cycle < 5; cycle++) {
  await page.locator('a[href="/projects/blogflow-ai"]').first().click();
  await page.waitForURL("**/projects/blogflow-ai");
  await page.waitForFunction(() => window.gpuAudit.created === window.gpuAudit.lost, { timeout: 10000 });
  const audit = await page.evaluate(() => window.gpuAudit);
  results.push({ cycle, ...audit, canvases: await page.locator("canvas").count() });
  assert.equal(audit.created, audit.lost);
  await page.goBack();
  await page.waitForSelector("[data-ready]");
}
await page.locator("footer").evaluate(element => element.scrollIntoView({ behavior: "instant" }));
await page.waitForTimeout(500);
const before = await page.evaluate(() => window.gpuAudit.draws);
await page.waitForTimeout(500);
assert.equal(await page.evaluate(() => window.gpuAudit.draws), before);
await page.locator("#top").evaluate(element => element.scrollIntoView({ behavior: "instant" }));
await page.waitForTimeout(400);
await page.evaluate(() => {
  Object.defineProperty(document, "hidden", { configurable: true, get: () => true });
  document.dispatchEvent(new Event("visibilitychange"));
});
const hiddenBefore = await page.evaluate(() => window.gpuAudit.draws);
await page.waitForTimeout(500);
assert.equal(await page.evaluate(() => window.gpuAudit.draws), hiddenBefore);
fs.writeFileSync("docs/audits/gpu-lifecycle.json", JSON.stringify({ results, offscreenPaused: true, simulatedHiddenPaused: true }, null, 2));
console.log("Five navigation cycles released all contexts; offscreen and simulated hidden rendering paused.");
await browser.close();
