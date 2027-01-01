import { chromium, firefox, webkit } from "playwright";
import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";

const results = [];
for (const [name, engine] of Object.entries({ edge: chromium, firefox, webkit })) {
  const browser = await engine.launch(name === "edge" ? { channel: "msedge" } : {});
  try {
    for (const width of [390, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, hasTouch: width === 390 });
      const errors = [];
      page.on("pageerror", e => errors.push(e.message));
      await page.goto("http://localhost:3100/", { waitUntil: "networkidle" });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0);
      const link = page.locator(".atelier-rent .atelier-art-link");
      await link.scrollIntoViewIfNeeded();
      await page.waitForTimeout(1200);
      const initial = await page.locator(".atelier-rent .atelier-image-depth").evaluate(el => getComputedStyle(el).translate);
      await page.mouse.wheel(0, 180);
      await page.waitForTimeout(300);
      const next = await page.locator(".atelier-rent .atelier-image-depth").evaluate(el => getComputedStyle(el).translate);
      const supportsTimeline = await page.evaluate(() => CSS.supports("animation-timeline", "view()"));
      if (width === 390 || !supportsTimeline) assert.equal(initial, "none");
      else assert.notEqual(initial, next);
      if (width === 390) await link.tap();
      else await link.click();
      await page.waitForURL("**/projects/rentflix");
      await page.getByRole("link", { name: "Selected work", exact: true }).click();
      await page.waitForURL("**/#work");
      await page.waitForTimeout(500);
      await page.emulateMedia({ reducedMotion: "reduce" });
      assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), "auto");
      assert.equal(errors.length, 0);
      results.push({ name, width, supportsTimeline, initial, next, touchOrClickNavigation: "passed", errors });
      await page.close();
    }
    if (name === "edge") {
      const page = await browser.newPage();
      await page.addInitScript(() => { delete window.IntersectionObserver; Element.prototype.animate = undefined; });
      await page.goto("http://localhost:3100/", { waitUntil: "networkidle" });
      await page.locator(".atelier-auv .atelier-art-link").scrollIntoViewIfNeeded();
      assert.ok(await page.locator(".atelier-auv .atelier-art-link").isVisible());
      results.push({ name, missingAnimationAPIs: "Static artwork links remain visible and usable" });
      await page.close();
    }
  } finally { await browser.close(); }
}
writeFileSync("docs/fieldnotes/phase5b/after/fallbacks.json", JSON.stringify(results, null, 2));
console.log("Edge, Firefox and WebKit: pointer/touch, parallax fallback, route and reduced motion checks passed.");
