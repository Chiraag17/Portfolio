import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";

const out = "docs/fieldnotes/phase5b/after";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
const report = { runs: [] };
try {
  for (const [name, width, height] of [["desktop", 1440, 900], ["mobile", 390, 844]]) {
    const context = await browser.newContext({ viewport: { width, height }, hasTouch: name === "mobile", isMobile: name === "mobile", recordVideo: { dir: `${out}/recordings`, size: { width, height } } });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    await page.addInitScript(() => {
      window.motionAudit = { tasks: [], cls: 0, lcp: 0, frames: [] };
      new PerformanceObserver(list => list.getEntries().forEach(e => window.motionAudit.tasks.push(e.duration))).observe({ type: "longtask", buffered: true });
      new PerformanceObserver(list => list.getEntries().forEach(e => { if (!e.hadRecentInput) window.motionAudit.cls += e.value; })).observe({ type: "layout-shift", buffered: true });
      new PerformanceObserver(list => list.getEntries().forEach(e => window.motionAudit.lcp = e.startTime)).observe({ type: "largest-contentful-paint", buffered: true });
    });
    await page.goto("http://localhost:3100/", { waitUntil: "load" });
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `${out}/${name}-hero.png` });
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), "Skip to content");
    await page.keyboard.press("Enter");
    await page.mouse.move(width * .75, height * .35);
    await page.waitForTimeout(350);
    const lighting = await page.locator("#top").evaluate(el => el.style.getPropertyValue("--light-x"));
    if (name === "desktop") assert.ok(lighting);
    else assert.equal(lighting, "");
    if (name === "mobile") {
      await page.getByRole("button", { name: "Open navigation" }).tap();
      await page.waitForTimeout(350);
      await page.screenshot({ path: `${out}/mobile-menu.png` });
      await page.keyboard.press("Escape");
      assert.equal(await page.evaluate(() => document.activeElement.getAttribute("aria-label")), "Open navigation");
    }
    await page.evaluate(() => {
      window.revealSamples = [];
      const sample = setInterval(() => {
        for (const el of document.querySelectorAll("[data-atelier-motion]")) {
          if (el.getAnimations().length) window.revealSamples.push({ className: el.className, clip: getComputedStyle(el).clipPath, opacity: getComputedStyle(el).opacity });
        }
      }, 100);
      window.stopRevealSample = () => clearInterval(sample);
    });
    // Real wheel input keeps native scrolling in control. Record the entire page.
    let previous = -1;
    for (let i = 0; i < 70; i++) {
      const y = await page.evaluate(() => scrollY);
      if (y === previous && i > 1) break;
      previous = y;
      await page.mouse.wheel(0, height * .55);
      await page.waitForTimeout(480);
    }
    await page.waitForTimeout(1100);
    const samples = await page.evaluate(() => { window.stopRevealSample(); return window.revealSamples; });
    assert.ok(samples.some(s => s.className.includes("atelier-cover")), "Observed image reveal in motion");
    assert.ok(samples.some(s => s.className === ""), "Observed interlude line motion");
    const metrics = await page.evaluate(() => window.motionAudit);
    const states = [];
    for (const [selector, label, active, surface] of [["#work", "selected-work", "work", "light"], [".atelier-interlude", "interlude", null, "dark"], ["#about", "about", "about", "light"], ["#github", "archive", "github", "dark"], ["#contact", "contact", "contact", "dark"]]) {
      await page.locator(selector).evaluate(el => scrollTo({ top: el.getBoundingClientRect().top + scrollY - document.querySelector(".site-header").offsetHeight + 1, behavior: "instant" }));
      await page.waitForTimeout(400);
      const current = await page.locator('.site-navigation a[aria-current="true"]').getAttribute("href").catch(() => null);
      const currentSurface = await page.locator(".site-header").getAttribute("data-surface");
      assert.equal(current, active ? `/#${active}` : null);
      assert.equal(currentSurface, surface);
      states.push({ selector, current, surface: currentSurface });
      await page.locator(selector).screenshot({ path: `${out}/${name}-${label}.png` });
    }
    for (const [slug, label] of [["blog", "blogflow"], ["rent", "rentflix"], ["auv", "auv"]]) {
      const link = page.locator(`.atelier-${slug} .atelier-art-link`);
      await link.scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      await page.locator(`.atelier-${slug} img`).evaluate(img => img.decode());
      await page.locator(`.atelier-${slug} .atelier-cover`).screenshot({ path: `${out}/${name}-${label}-artwork.png` });
    }
    const cover = page.locator(".atelier-blog .atelier-art-link");
    await cover.scrollIntoViewIfNeeded();
    await cover.focus();
    assert.notEqual(await cover.evaluate(el => getComputedStyle(el).outlineStyle), "none");
    await page.keyboard.press("Enter");
    await page.waitForURL("**/projects/blogflow-ai");
    await page.waitForTimeout(600);
    await page.screenshot({ path: `${out}/${name}-case-entry.png` });
    assert.equal(await page.locator(".fn-case h1").innerText(), "BlogFlow AI");
    await page.goBack();
    await page.waitForURL(url => url.pathname === "/");
    await page.waitForTimeout(400);
    const backScroll = await page.evaluate(() => scrollY);
    assert.ok(backScroll > 500, "Browser back restored gallery scroll");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForTimeout(150);
    const reduced = await page.evaluate(() => ({ scroll: getComputedStyle(document.documentElement).scrollBehavior, pending: document.getAnimations().filter(a => a.playState === "running").length, depth: getComputedStyle(document.querySelector(".atelier-image-depth")).translate, pointer: document.querySelector("#top").style.getPropertyValue("--light-x") }));
    assert.equal(reduced.scroll, "auto");
    assert.equal(reduced.pending, 0);
    assert.equal(reduced.depth, "none");
    assert.equal(reduced.pointer, "");
    assert.equal(errors.length, 0);
    const video = page.video();
    await context.close();
    await video.saveAs(`${out}/${name}-scroll.webm`);
    report.runs.push({ name, errors, lighting, states, backScroll, reduced, metrics, revealSamples: samples });
  }
  const fallback = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  await fallback.goto("http://localhost:3100/", { waitUntil: "networkidle" });
  assert.ok(await fallback.getByRole("link", { name: "Work", exact: true }).isVisible());
  assert.equal(await fallback.locator(".atelier-art-link").count(), 3);
  await fallback.screenshot({ path: `${out}/mobile-no-js.png`, fullPage: true });
  report.noJavaScript = "Navigation and all artwork links available";
  await fallback.close();
} finally {
  writeFileSync(`${out}/motion.json`, JSON.stringify(report, null, 2));
  await browser.close();
}
console.log("Desktop/mobile motion, navigation, reduced motion, keyboard, browser back and no-JS checks passed.");
