import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";

const out = process.argv[2] ?? "docs/fieldnotes/phase2";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
const routes = ["/", "/projects/blogflow-ai", "/projects/rentflix", "/projects/auv-network-security"];
const widths = [["desktop", 1440, 900], ["laptop", 1024, 850], ["tablet", 768, 950], ["mobile", 390, 844], ["small", 320, 740]];
const reports = [];

for (const [viewport, width, height] of widths) {
  for (const route of routes) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    const errors = [];
    const consoleErrors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => { if (message.type() === "error") consoleErrors.push(message.text()); });
    await page.addInitScript(() => {
      window.__fieldnotesLongTasks = [];
      window.__fieldnotesLayoutShift = 0;
      try { new PerformanceObserver(list => { for (const entry of list.getEntries()) window.__fieldnotesLongTasks.push(Math.round(entry.duration)); }).observe({ type: "longtask", buffered: true }); } catch {}
      try { new PerformanceObserver(list => { for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__fieldnotesLayoutShift += entry.value; }).observe({ type: "layout-shift", buffered: true }); } catch {}
    });
    const response = await page.goto(`http://localhost:3100${route}`, { waitUntil: "networkidle" });
    await page.locator("h1").first().waitFor();
    if (viewport === "desktop" || viewport === "tablet" || viewport === "mobile") {
      const totalHeight = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let offset = 0; offset < totalHeight; offset += height) {
        await page.evaluate((y) => window.scrollTo(0, y), offset);
        await page.waitForTimeout(90);
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.locator("img").evaluateAll(async (images) => {
        await Promise.all(images.map((img) => img.decode().catch(() => undefined)));
      });
    }
    const slug = route === "/" ? "home" : route.split("/").pop();
    if (viewport === "desktop" || viewport === "tablet" || viewport === "mobile") await page.screenshot({ path: `${out}/${viewport}-${slug}.png`, fullPage: true, animations: "disabled" });
    const report = { viewport, route, status: response.status(), overflow: await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), h1: await page.locator("h1").first().innerText(), maxObservedLongTaskMs: await page.evaluate(() => Math.max(0, ...window.__fieldnotesLongTasks)), layoutShift: await page.evaluate(() => Number(window.__fieldnotesLayoutShift.toFixed(4))), brokenImages: await page.locator("img").evaluateAll((images) => images.filter((img) => img.complete && img.naturalWidth === 0).length), errors, consoleErrors };
    if (route === "/") {
      report.sections = await page.locator("main > section").count();
      report.caseLinks = await page.getByRole("link", { name: /Explore case study/ }).count();
      report.navigation = await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link").allTextContents();
      if (width <= 768) {
        const menu = page.getByRole("button", { name: "Open navigation" });
        await menu.click();
        report.menuOpened = await page.getByRole("button", { name: "Close navigation" }).getAttribute("aria-expanded");
        await page.keyboard.press("Escape");
        report.menuClosed = await page.getByRole("button", { name: "Open navigation" }).getAttribute("aria-expanded");
      }
    }
    if (route === "/projects/blogflow-ai") {
      await page.getByText("Open the workflow explorer").click();
      await page.getByRole("button", { name: "Request revision" }).click();
      report.labRevision = await page.getByText("A revision request returns the draft").count();
    }
    console.log(JSON.stringify(report));
    reports.push(report);
    await page.close();
  }
}
const missing = await browser.newPage();
const response = await missing.goto("http://localhost:3100/projects/not-a-project");
console.log(JSON.stringify({ route: "/projects/not-a-project", status: response.status(), title: await missing.title() }));
writeFileSync(`${out}/review.json`, JSON.stringify(reports, null, 2));
await missing.close();
await browser.close();
