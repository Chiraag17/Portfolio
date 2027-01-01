import { chromium } from "playwright";
import { writeFileSync } from "node:fs";
import axe from "axe-core";

const out = "docs/fieldnotes/phase5b/after";
const browser = await chromium.launch({ channel: "msedge" });
const audit = [];
try {
  for (const [name, width, height] of [["desktop", 1440, 900], ["mobile", 390, 844]]) {
    const context = await browser.newContext({ viewport: { width, height }, hasTouch: name === "mobile", isMobile: name === "mobile", recordVideo: { dir: `${out}/recordings`, size: { width, height } } });
    const page = await context.newPage();
    await page.goto("http://localhost:3100/", { waitUntil: "load" });
    await page.waitForTimeout(1500);
    if (name === "desktop") {
      await page.mouse.move(1050, 320, { steps: 20 });
      await page.waitForTimeout(600);
    } else {
      await page.getByRole("button", { name: "Open navigation" }).tap();
      await page.waitForTimeout(700);
      await page.getByRole("button", { name: "Close navigation" }).tap();
    }
    const bottom = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    for (let y = 0; y < bottom; y += 230) {
      await page.mouse.wheel(0, 230);
      await page.waitForTimeout(500);
    }
    await page.waitForTimeout(1200);
    await page.getByRole("link", { name: /Back to top/ }).click();
    await page.waitForTimeout(1300);
    await page.getByRole("link", { name: "Scroll to selected work" }).click();
    await page.waitForTimeout(1200);
    await page.locator(".atelier-blog .atelier-art-link").click();
    await page.waitForURL("**/projects/blogflow-ai");
    await page.waitForTimeout(1000);
    const video = page.video();
    await context.close();
    await video.saveAs(`${out}/${name}-preview.webm`);

    const still = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    await still.goto("http://localhost:3100/", { waitUntil: "networkidle" });
    for (const img of await still.locator("#work img").all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate(el => el.decode());
    }
    await still.evaluate(() => scrollTo(0, 0));
    await still.screenshot({ path: `${out}/${name}-home.png`, fullPage: true });
    await still.locator("#github").screenshot({ path: `${out}/${name}-archive.png`, style: ".site-header,.skip-link{visibility:hidden!important}" });
    await still.addScriptTag({ content: axe.source });
    const violations = await still.evaluate(() => window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] } }).then(r => r.violations));
    audit.push({ name, overflow: await still.evaluate(() => document.documentElement.scrollWidth - innerWidth), violations });
    await still.close();
  }
} finally { await browser.close(); }
writeFileSync(`${out}/final-home.json`, JSON.stringify(audit, null, 2));
if (audit.some(r => r.overflow || r.violations.length)) throw new Error("Final homepage audit failed");
console.log("Final preview recordings, full-page images and homepage accessibility checks saved.");
