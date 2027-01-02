import { chromium } from "playwright";
import axe from "axe-core";
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const out = "docs/fieldnotes/phase5c/captures";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
const layoutOnly = process.argv.includes("--layout-only");
const report = layoutOnly ? JSON.parse(readFileSync(`${out}/verification.json`, "utf8")) : { layouts: [], interactions: [], fallbacks: [] };
report.layouts = [];
const study = concept => `http://127.0.0.1:3200/concept-${concept}.html`;
try {
  const baseline = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const existing = await baseline.goto("http://localhost:3100/", { waitUntil: "networkidle" });
  assert.equal(existing.status(), 200);
  await baseline.screenshot({ path: `${out}/production-unchanged.png` });
  await baseline.close();
  for (const concept of ["a", "b"]) {
    for (const width of [320, 390, 768, 1024, 1440]) {
      const height = width < 700 ? 844 : 1000;
      const context = await browser.newContext({ viewport: { width, height }, hasTouch: width < 700, isMobile: width < 700 });
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", error => errors.push(error.message));
      await page.addInitScript(() => {
        window.audit = { cls: 0, tasks: [], lcp: 0 };
        new PerformanceObserver(list => list.getEntries().forEach(e => { if (!e.hadRecentInput) window.audit.cls += e.value; })).observe({ type: "layout-shift", buffered: true });
        new PerformanceObserver(list => list.getEntries().forEach(e => window.audit.tasks.push(e.duration))).observe({ type: "longtask", buffered: true });
        new PerformanceObserver(list => list.getEntries().forEach(e => window.audit.lcp = e.startTime)).observe({ type: "largest-contentful-paint", buffered: true });
      });
      const response = await page.goto(study(concept), { waitUntil: "networkidle" });
      await page.waitForFunction(() => document.querySelector(".hero").dataset.state === "settled");
      assert.equal(response.status(), 200);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      const heading = await page.getByRole("heading", { level: 1 }).innerText();
      assert.equal(heading, "Chiraag Mutupuri");
      assert.equal(overflow, 0);
      assert.equal(await page.evaluate(() => document.getAnimations().filter(a => a.playState === "running").length), 0);
      const metrics = await page.evaluate(() => window.audit);
      const file = width === 1440 ? "desktop" : width === 390 ? "mobile" : String(width);
      await page.screenshot({ path: `${out}/${concept}-${file}.png` });
      await page.addScriptTag({ content: axe.source });
      const violations = await page.evaluate(() => window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] } }).then(r => r.violations.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) }))));
      assert.equal(violations.length, 0, JSON.stringify(violations));
      assert.equal(errors.length, 0);
      report.layouts.push({ concept, width, overflow, heading, violations, errors, metrics });
      console.log(`Concept ${concept}, ${width}px: layout and accessibility passed`);
      await context.close();
    }
    if (layoutOnly) continue;
    for (const [name, width, height] of [["desktop", 1440, 1000], ["mobile", 390, 844]]) {
      const context = await browser.newContext({ viewport: { width, height }, hasTouch: name === "mobile", isMobile: name === "mobile", recordVideo: { dir: `${out}/raw`, size: { width, height } } });
      const page = await context.newPage();
      await page.goto(study(concept));
      await page.waitForTimeout(3200);
      const replay = page.getByRole("button", { name: "Replay Intro" });
      await replay.focus();
      assert.notEqual(await replay.evaluate(el => getComputedStyle(el).outlineStyle), "none");
      await page.keyboard.press("Enter");
      await page.waitForTimeout(1250);
      const mask = await page.locator(".world").first().evaluate(el => ({ opacity: Number(getComputedStyle(el).opacity), clip: getComputedStyle(el).clipPath, source: el.querySelector("image").getAttribute("href") }));
      assert.ok(mask.opacity > .95);
      assert.ok(mask.clip.includes("letter-0"));
      assert.equal(await page.locator(".world image").count(), 15);
      if (name === "desktop") {
        await page.evaluate(() => document.getAnimations().forEach(a => { a.pause(); a.currentTime = 1300; }));
        await page.screenshot({ path: `${out}/${concept}-mask.png` });
      }
      await page.waitForTimeout(1750);
      // Multiple replay presses must replace, rather than stack, animations.
      await replay.click();
      const firstCount = await page.evaluate(() => document.getAnimations().length);
      await replay.click();
      const secondCount = await page.evaluate(() => document.getAnimations().length);
      assert.equal(firstCount, secondCount);
      await page.waitForTimeout(3000);
      assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
      await page.mouse.move(width * .8, 200);
      await page.waitForTimeout(120);
      const pointer = await page.locator(".hero").evaluate(el => el.style.getPropertyValue("--px"));
      if (name === "mobile") assert.equal(pointer, "");
      else assert.ok(pointer);
      await page.getByRole("link", { name: "Explore My Work" }).click();
      await page.waitForTimeout(650);
      await page.locator(".proof-link").first().click();
      await page.waitForURL("**/projects/blogflow-ai");
      await page.waitForTimeout(400);
      await page.goBack();
      await page.waitForURL(url => url.pathname.endsWith(`concept-${concept}.html`));
      await page.waitForTimeout(150);
      assert.equal(await page.locator(".hero").getAttribute("data-state"), "settled");
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await page.waitForTimeout(200);
      if (name === "mobile") await replay.tap(); else await replay.click();
      assert.equal(await page.locator(".hero").getAttribute("data-state"), "playing");
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.waitForTimeout(150);
      assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
      assert.equal(await page.locator(".world").first().evaluate(el => getComputedStyle(el).opacity), "0");
      assert.equal(await page.locator(".hero").evaluate(el => el.style.getPropertyValue("--px")), "");
      await replay.click();
      assert.equal(await page.locator(".hero").getAttribute("data-state"), "settled");
      const video = page.video();
      await context.close();
      await video.saveAs(`${out}/${concept}-${name}-interaction.webm`);
      report.interactions.push({ concept, name, mask, firstCount, secondCount, replay: "passed", sessionReturn: "no automatic replay", reducedMotion: "static; zero animations", pointer });
    }
    for (const mode of ["no-js", "reduced", "no-waapi"]) {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 }, javaScriptEnabled: mode !== "no-js", reducedMotion: mode === "reduced" ? "reduce" : "no-preference" });
      if (mode === "no-waapi") await page.addInitScript(() => { Element.prototype.animate = undefined; });
      await page.goto(study(concept), { waitUntil: "networkidle" });
      assert.ok(await page.getByRole("heading", { name: "Chiraag Mutupuri" }).isVisible());
      assert.equal(await page.locator(".glyph").first().evaluate(el => getComputedStyle(el).opacity), "1");
      assert.ok(await page.getByRole("link", { name: "Explore My Work" }).isVisible());
      if (mode === "no-js") await page.screenshot({ path: `${out}/${concept}-no-js.png` });
      report.fallbacks.push({ concept, mode, result: "Complete static title and usable CTA" });
      await page.close();
    }
  }
} finally {
  writeFileSync(`${out}/verification.json`, JSON.stringify(report, null, 2));
  await browser.close();
}
console.log("Both studies: responsive, accessibility, masks, replay, return navigation, pointer gating and static fallback checks passed.");
