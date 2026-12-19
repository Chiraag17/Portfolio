import { chromium } from "playwright";
import assert from "node:assert/strict";
(async()=>{
 const b=await chromium.launch({channel:"msedge",args:["--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
 try {
 for(const mode of ["nojs","reduced","failure","normal"]){
 const p=await b.newPage({viewport:{width:1440,height:1000},javaScriptEnabled:mode!=="nojs",reducedMotion:mode==="reduced"?"reduce":"no-preference"});
 if(mode==="failure")await p.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){if(type.includes("webgl"))return null;return original.call(this,type,...args)}});
 await p.goto("http://localhost:3100");
 if(mode==="normal"){
 for(const id of ["top","work","expertise","path","expertise","work","top"]){
 await p.locator("#"+id+" .sculpture-stage").evaluate(e=>e.scrollIntoView({behavior:"instant",block:"center"}));
 await p.waitForSelector("#"+id+" [data-ready]");
 assert.equal(await p.locator("canvas").count(),1);
 }
 await p.locator("#work").evaluate(e=>e.scrollIntoView({behavior:"instant"}));
 await p.waitForTimeout(900);
 await p.screenshot({path:"desktop-audit.png"});
 await p.goto("http://localhost:3100/projects/blogflow-ai");
 await p.getByRole("link",{name:"About",exact:true}).click();
 await p.waitForURL("**/#about");
 await p.goBack();await p.goForward();
 }else {await p.waitForTimeout(800);assert.equal(await p.locator("canvas").count(),0);assert.ok(await p.locator(".sculpture").isVisible())}
 console.log(mode,"passed"); await p.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
