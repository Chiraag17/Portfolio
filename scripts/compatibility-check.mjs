import { chromium, firefox, webkit } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";

const routes = ["/", "/projects/blogflow-ai", "/projects/rentflix", "/projects/auv-network-security"];
const results = [];
for (const [name, engine] of Object.entries({ firefox, webkit })) {
  let browser;
  try {
    browser = await engine.launch({ timeout: 15000 });
    for (const width of [390, 1440]) {
      for (const route of routes) {
        const page = await browser.newPage({ viewport: { width, height: 1000 }, reducedMotion: "reduce" });
        page.setDefaultTimeout(15000);
        page.setDefaultNavigationTimeout(15000);
        const errors = [];
        page.on("pageerror", error => errors.push(error.message));
        const response = await page.goto("http://localhost:3100" + route);
        await page.waitForTimeout(500);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        assert.equal(response.status(), 200);
        assert.equal(overflow, 0);
        const tabs = page.getByRole("tab");
        if (await tabs.count() > 1) {
          await tabs.first().focus();
          await page.keyboard.press("ArrowRight");
          assert.equal(await tabs.nth(1).getAttribute("aria-selected"), "true");
        }
        results.push({ browser: name, width, route, overflow, errors });
        fs.writeFileSync("docs/audits/compatibility.json", JSON.stringify(results, null, 2));
        console.log(name, width, route);
        await page.close();
      }
    }
  } catch (error) {
    results.push({ browser: name, failure: String(error) });
  } finally {
    await browser?.close();
  }
}
const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: "reduce" });
for (const route of routes) {
  await page.goto("http://localhost:3100" + route);
  for (const zoom of [2, 4]) {
    await page.evaluate(value => { document.documentElement.style.zoom = String(value); }, zoom);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    results.push({ browser: "edge", route, cssZoom: zoom, overflow });
  }
}
await page.goto("http://localhost:3100/projects/uncached-" + Date.now());
assert.equal(await page.locator('meta[name="robots"]').getAttribute("content"), "noindex");
await browser.close();
fs.writeFileSync("docs/audits/compatibility.json", JSON.stringify(results, null, 2));
console.log(JSON.stringify(results.filter(result => result.failure || result.errors?.length || result.overflow), null, 2));
console.log("Recorded", results.length, "checks");
