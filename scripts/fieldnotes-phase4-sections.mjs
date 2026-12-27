import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const out = "docs/fieldnotes/phase4/after";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
try {
  for (const [name, width, height] of [["desktop", 1440, 900], ["mobile", 390, 844]]) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    await page.goto("http://localhost:3100/", { waitUntil: "networkidle" });
    for (const [section, label] of [["top", "hero"], ["work", "selected-work"], ["about", "about"], ["github", "open-source"], ["contact", "contact"]]) {
      await page.locator(`#${section}`).screenshot({ path: `${out}/${name}-${label}.png`, animations: "disabled" });
    }
    await page.close();
  }
} finally {
  await browser.close();
}
