import { chromium } from "playwright";
const browser = await chromium.launch({ channel: "msedge" });
try {
  for (const [name, width, height] of [["desktop", 1440, 900], ["mobile", 390, 844]]) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    await page.goto("http://localhost:3100/", { waitUntil: "networkidle" });
    for (const img of await page.locator("#work img").all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate(el => el.decode());
    }
    for (const [selector, label] of [["#top", "hero"], ["#work", "selected-work"], [".atelier-blog .atelier-cover", "blogflow-artwork"], [".atelier-rent .atelier-cover", "rentflix-artwork"], [".atelier-auv .atelier-cover", "auv-artwork"], [".atelier-interlude", "interlude"], ["#about", "about"], ["#github", "archive"], ["#contact", "contact"]]) {
      // Element captures can include fixed UI at misleading positions when the
      // element exceeds the viewport. Hide only that UI for these stills.
      await page.locator(selector).screenshot({ path: `docs/fieldnotes/phase5b/after/${name}-${label}.png`, style: ".site-header,.skip-link{visibility:hidden!important}", animations: "disabled" });
    }
    await page.close();
  }
} finally { await browser.close(); }
