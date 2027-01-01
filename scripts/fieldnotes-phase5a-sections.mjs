import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const out = process.argv[2] ?? "docs/fieldnotes/phase5a/after";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
try {
  for (const [name, width, height] of [["desktop", 1440, 900], ["mobile", 390, 844]]) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    await page.goto("http://localhost:3100/", { waitUntil: "networkidle" });
    for (const img of await page.locator("#work img").all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate((element) => element.decode());
    }
    for (const [selector, label] of [["#top", "hero"], ["#work", "selected-work"], [".atelier-blog .atelier-cover", "blogflow-artwork"], [".atelier-rent .atelier-cover", "rentflix-artwork"], [".atelier-auv .atelier-cover", "auv-artwork"], [".atelier-interlude", "interlude"]]) {
      const element = page.locator(selector);
      if (await element.count()) await element.screenshot({ path: `${out}/${name}-${label}.png`, animations: "disabled" });
    }
    await page.close();
  }
} finally {
  await browser.close();
}
