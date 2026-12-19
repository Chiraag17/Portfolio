import { chromium, firefox, webkit } from "playwright";
import fs from "node:fs";
import axe from "axe-core";
import assert from "node:assert/strict";
const routes = ["/", "/projects/blogflow-ai", "/projects/rentflix", "/projects/auv-network-security"];
(async () => {
  const browser = await chromium.launch({channel:"msedge",args:["--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
  const report = { samples: [], violations: [], browsers: {}, errors: [] };
  for (const width of [320,390,768,900,1024,1440,1920]) {
    for (const route of routes) {
      const page = await browser.newPage({viewport:{width,height:1000},isMobile:width<700,hasTouch:width<700});
      page.on("pageerror",e=>report.errors.push(e.message));
      await page.addInitScript(()=>{
        window.audit={lcp:0,cls:0,blocking:0};
        for(const [type,fn] of [
          ["largest-contentful-paint",e=>window.audit.lcp=e.startTime],
          ["layout-shift",e=>{if(!e.hadRecentInput)window.audit.cls+=e.value}],
          ["longtask",e=>window.audit.blocking+=Math.max(0,e.duration-50)]
        ])new PerformanceObserver(list=>list.getEntries().forEach(fn)).observe({type,buffered:true});
      });
      const response=await page.goto("http://localhost:3100"+route);
      assert.equal(response.status(),200);
      await page.waitForTimeout(1800);
      const sample=await page.evaluate(()=>({
        ...window.audit,fcp:performance.getEntriesByName("first-contentful-paint")[0]?.startTime,
        overflow:document.documentElement.scrollWidth-innerWidth,
        assets:performance.getEntriesByType("resource").map(r=>({type:r.initiatorType,bytes:r.transferSize,name:r.name.split("/").pop()}))
      }));
      report.samples.push({width,route,...sample});
      if(width===390 || width===1440){
        await page.addScriptTag({content:axe.source});
        const result=await page.evaluate(()=>axe.run());
        report.violations.push({width,route,issues:result.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))});
      }
      if(route!=="/"){
        assert.equal(await page.locator("canvas").count(),0);
        const tabs=page.getByRole("tab");
        if(await tabs.count()>1){await tabs.first().focus();await page.keyboard.press("ArrowRight");assert.equal(await tabs.nth(1).getAttribute("aria-selected"),"true")}
      }
      if(width===390 && route==="/"){await page.getByRole("button",{name:"Open navigation"}).click();await page.keyboard.press("Escape");assert.equal(await page.getByRole("button",{name:"Open navigation"}).getAttribute("aria-expanded"),"false")}
      if(width===390 && route==="/")await page.screenshot({path:"mobile-audit.png",fullPage:true});
      await page.close();
    }
  }
  for(const route of ["/projects/unknown-"+Date.now(),"/missing-"+Date.now()]){
    const p=await browser.newPage();const r=await p.goto("http://localhost:3100"+route);
    assert.equal(r.status(), 404, "Unknown routes must return HTTP 404");
    report.samples.push({route,status:r.status(),noindex:await p.locator('meta[name="robots"]').getAttribute("content")});await p.close();
  }
  for(const [name,engine] of Object.entries({firefox,webkit})){
    try {const b=await engine.launch();await b.close();report.browsers[name]="available"}catch{report.browsers[name]="not installed"}
  }
  await browser.close();
  fs.writeFileSync(process.argv[2]||"audit-results.json",JSON.stringify(report,null,2));
  console.log(JSON.stringify({checks:report.samples.length,violations:report.violations,errors:report.errors,browsers:report.browsers,overflow:report.samples.filter(s=>s.overflow>0)},null,2));
  assert.equal(report.errors.length, 0, "Uncaught browser errors");
  assert.equal(report.samples.filter(sample => sample.overflow > 0).length, 0, "Horizontal overflow");
  assert.equal(report.violations.flatMap(result => result.issues).length, 0, "Accessibility violations");
})().catch(e=>{console.error(e);process.exitCode=1});
