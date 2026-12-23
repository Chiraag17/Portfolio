import { chromium } from "playwright";
import { fileURLToPath } from "node:url";

const browser = await chromium.launch({ channel: "msedge" });
for (const concept of ["a", "b"]) {
  for (const [device, width, height] of [["desktop", 1440, 900], ["mobile", 390, 844]]) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(new URL(`./concept-${concept}.html`, import.meta.url).href);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: fileURLToPath(new URL(`./concept-${concept}-${device}.png`, import.meta.url)), fullPage: true });
    console.log(JSON.stringify({ concept, device, height: await page.evaluate(() => document.body.scrollHeight), overflow: await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), sections: await page.locator("main > section").count(), errors }));
    await page.close();
  }
}
await browser.close();
