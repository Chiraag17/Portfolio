import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const out = new URL("./baseline/", import.meta.url);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
const routes = ["/", "/projects/blogflow-ai", "/projects/rentflix", "/projects/auv-network-security"];
for (const [label, width, height] of [["desktop", 1440, 900], ["mobile", 390, 844]]) {
  for (const route of routes) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    const response = await page.goto(`http://localhost:3100${route}`, { waitUntil: "domcontentloaded" });
    await page.locator("h1").first().waitFor();
    await page.screenshot({ path: new URL(`${label}-${route === "/" ? "home" : route.split("/").pop()}.png`, out).pathname.slice(1), fullPage: true, animations: "disabled" });
    console.log(JSON.stringify({ label, route, status: response.status(), title: await page.title(), headings: await page.locator("h1, h2").allTextContents(), overflow: await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), errors }));
    await page.close();
  }
}
await browser.close();
