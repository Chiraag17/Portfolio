import { chromium } from "playwright";
const out = "docs/fieldnotes/phase5c/captures";
const browser = await chromium.launch({ channel: "msedge" });
try {
  for (const concept of (process.argv[2] ? [process.argv[2]] : ["a", "b"])) {
    for (const [name, width, height] of [["desktop", 1440, 1000], ["mobile", 390, 844]]) {
      const context = await browser.newContext({ viewport: { width, height }, hasTouch: name === "mobile", isMobile: name === "mobile", recordVideo: { dir: `${out}/raw`, size: { width, height } } });
      const page = await context.newPage();
      await page.goto(`http://127.0.0.1:3200/concept-${concept}.html`);
      await page.waitForFunction(() => document.querySelector(".hero").dataset.state === "settled");
      await page.waitForTimeout(650);
      if (name === "desktop") await page.mouse.move(1000, 200, { steps: 12 });
      const replay = page.getByRole("button", { name: "Replay Intro" });
      if (name === "mobile") await replay.tap(); else await replay.click();
      await page.waitForFunction(() => document.querySelector(".hero").dataset.state === "settled");
      await page.waitForTimeout(650);
      await page.getByRole("link", { name: "Explore My Work" }).click();
      await page.waitForTimeout(1200);
      const video = page.video();
      await context.close();
      await video.saveAs(`${out}/${concept}-${name}.webm`);
    }
  }
} finally { await browser.close(); }
console.log("Clean entrance/replay/scroll preview clips saved for the selected concepts.");
