import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const output = "docs/fieldnotes/phase3/source";
mkdirSync(output, { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });

for (const [label, width, height] of [["desktop", 1440, 900], ["mobile", 390, 844]]) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const response = await page.goto("https://blogflow-ai-ivory.vercel.app/", { waitUntil: "networkidle", timeout: 30000 });
  await page.screenshot({ path: `${output}/blogflow-public-${label}.png`, fullPage: true, animations: "disabled" });
  console.log(JSON.stringify({
    label,
    status: response?.status(),
    title: await page.title(),
    h1: await page.locator("h1").allInnerTexts(),
    links: await page.locator("a").evaluateAll(nodes => nodes.slice(0, 12).map(node => ({ text: node.textContent?.trim(), href: node.getAttribute("href") }))),
    errors,
  }));
  await page.close();
}

const generator = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const generatorResponse = await generator.goto("https://blogflow-ai-ivory.vercel.app/generator", { waitUntil: "networkidle", timeout: 30000 });
await generator.screenshot({ path: `${output}/blogflow-public-generator.png`, fullPage: true, animations: "disabled" });
console.log(JSON.stringify({ route: "/generator", status: generatorResponse?.status(), finalUrl: generator.url(), heading: await generator.locator("h1").allInnerTexts() }));
await generator.close();

await browser.close();
