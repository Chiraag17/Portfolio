import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "msedge" });
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  await page.goto("http://localhost:3100");
  assert.ok(await page.getByRole("link", { name: "Work", exact: true }).isVisible());
  await page.close();
  const fallback = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  fallback.on("pageerror", error => errors.push(error.message));
  await fallback.addInitScript(() => {
    Object.defineProperty(Document.prototype, "startViewTransition", { configurable: true, value: undefined });
  });
  await fallback.goto("http://localhost:3100/projects/blogflow-ai");
  await fallback.getByRole("button", { name: "Open navigation" }).click();
  await fallback.getByRole("link", { name: "Work", exact: true }).click();
  await fallback.waitForURL("**/#work");
  await fallback.goBack();
  await fallback.waitForURL("**/projects/blogflow-ai");
  assert.equal(errors.length, 0);
  console.log("Mobile no-JavaScript navigation and unsupported ViewTransition navigation passed.");
} finally {
  await browser.close();
}
