import { chromium } from "playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch({ channel: "msedge" });
for (const [width, height] of [[1440, 1000], [900, 1100], [390, 844]]) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("http://localhost:3100/");
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0);
  assert.equal(await page.locator(".ink-hero-artwork .ink-gesture").evaluate(el => getComputedStyle(el).animationName), "none");
  assert.equal(await page.locator(".ink-cobalt-line").first().evaluate(el => getComputedStyle(el).animationName), "none");
  await page.getByRole("link", { name: /Explore work/ }).focus();
  assert.equal(await page.evaluate(() => document.activeElement?.matches(":focus-visible")), true);
  if (width === 390) {
    await page.getByRole("button", { name: "Open navigation" }).click();
    await page.keyboard.press("Escape");
    assert.equal(await page.getByRole("button", { name: "Open navigation" }).getAttribute("aria-expanded"), "false");
  }
  await page.getByRole("link", { name: "Open case study" }).first().click();
  await page.waitForURL("**/projects/blogflow-ai");
  await page.waitForTimeout(500);
  assert.equal(await page.getByRole("heading", { name: "BlogFlow AI", level: 1 }).count(), 1);
  assert.deepEqual(errors, []);
  console.log(`${width}px: reflow, reduced motion, keyboard, BlogFlow route passed`);
  await page.close();
}
await browser.close();
