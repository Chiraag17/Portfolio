import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch({ channel: "msedge" });
const result = {};
try {
  const home = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  await home.addInitScript(() => {
    window.__layoutShift = 0;
    try {
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) window.__layoutShift += entry.value;
        }
      }).observe({ type: "layout-shift", buffered: true });
    } catch {}
  });
  await home.goto("http://localhost:3100/", { waitUntil: "networkidle" });
  const nav = home.getByRole("navigation", { name: "Main navigation" });
  const expected = [["Work", "work"], ["About", "about"], ["Open Source", "github"], ["Contact", "contact"]];
  for (const [label, id] of expected) {
    assert.equal(await nav.getByRole("link", { name: label }).getAttribute("href"), `/#${id}`);
    assert.equal(await home.locator(`#${id}`).count(), 1);
  }
  result.navigation = expected.map(([label]) => label);
  result.repositoryRows = await home.locator(".fn-repo-list li").count();
  result.repositoryFallback = await home.locator(".fn-repo-fallback").count();
  assert.ok(result.repositoryRows > 0 || result.repositoryFallback === 1);
  assert.equal(await home.getByRole("link", { name: /résumé/i }).count(), 0);
  assert.equal(await home.locator(".fn-about-portrait").count(), 0);
  await home.locator("#about").scrollIntoViewIfNeeded();
  result.headerTopAfterScroll = await home.locator(".site-header").evaluate((el) => Math.round(el.getBoundingClientRect().top));
  assert.equal(result.headerTopAfterScroll, 0);
  result.reducedMotionScrollBehavior = await home.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior);
  assert.equal(result.reducedMotionScrollBehavior, "auto");
  result.layoutShift = await home.evaluate(() => Number(window.__layoutShift.toFixed(4)));
  await home.close();

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  await mobile.goto("http://localhost:3100/projects/rentflix", { waitUntil: "networkidle" });
  await mobile.keyboard.press("Tab");
  result.skipFocus = await mobile.evaluate(() => document.activeElement?.textContent?.trim());
  assert.equal(result.skipFocus, "Skip to content");
  result.focusOutline = await mobile.evaluate(() => getComputedStyle(document.activeElement).outlineStyle);
  assert.notEqual(result.focusOutline, "none");
  await mobile.getByRole("button", { name: "Open navigation" }).click();
  await mobile.keyboard.press("Escape");
  result.escapeFocus = await mobile.evaluate(() => document.activeElement?.getAttribute("aria-label"));
  assert.equal(result.escapeFocus, "Open navigation");
  await mobile.getByRole("button", { name: "Open navigation" }).click();
  await mobile.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Open Source" }).click();
  await mobile.waitForURL("**/#github");
  result.crossRouteTarget = await mobile.evaluate(() => location.hash);
  assert.equal(result.crossRouteTarget, "#github");
  await mobile.close();
  console.log(JSON.stringify(result, null, 2));
} finally {
  await browser.close();
}
