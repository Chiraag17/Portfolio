import { chromium } from "playwright";
import axe from "axe-core";

const browser = await chromium.launch({ channel: "msedge" });
let issueCount = 0;
for (const width of [390, 1440]) {
  for (const route of ["/", "/projects/blogflow-ai", "/projects/rentflix", "/projects/auv-network-security"]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    await page.goto(`http://localhost:3100${route}`, { waitUntil: "networkidle" });
    await page.addScriptTag({ content: axe.source });
    const issues = await page.evaluate(() => window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] } }).then(result => result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) }))));
    console.log(JSON.stringify({ width, route, issues }));
    issueCount += issues.length;
    await page.close();
  }
}
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto("http://localhost:3100/");
await page.keyboard.press("Tab");
console.log(JSON.stringify({ skipFocus: await page.evaluate(() => document.activeElement?.textContent?.trim()) }));
await page.close();
await browser.close();
if (issueCount) process.exitCode = 1;
