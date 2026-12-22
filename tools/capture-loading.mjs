// Renew the pictures in assets/loading after a change to the ground, the roads
// or the first view: node tools/serve.mjs, then node tools/capture-loading.mjs.
// Needs Playwright with Chromium.
//
// The app stops at the moment of the first live frame, because the files for
// everything that follows never arrive. Pictures are PNG files in the folder
// given as argument; convert them to assets/loading/<name>.webp.
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
const { chromium }=createRequire(import.meta.url)('playwright');
const [out='loading-png',address='http://localhost:8080/',only]=process.argv.slice(2);
// Each one is as tall (or as wide) as the widest range of screens it serves.
export const shots={
  tall:[405,900,true,2], phone:[420,840,true,2], tablet:[620,1000,true,1.5],
  'wide-phone':[960,400,true,2], wide:[1680,700,false,1]
};
mkdirSync(out,{recursive:true});
for(const [name,[width,height,phone,deviceScaleFactor]] of Object.entries(shots)){
  if(only&&!only.split(',').includes(name))continue;
  const browser=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor,hasTouch:phone,isMobile:phone});
  await page.route(/flyovers|infrastructure/,()=>{});
  await page.goto(address);
  await page.waitForFunction(()=>document.body.dataset.start==='map',null,{timeout:90000});
  await page.addStyleTag({content:'body>*:not(canvas){visibility:hidden!important}'});
  await page.waitForTimeout(3000);
  await page.screenshot({path:out+'/'+name+'.png'});
  await browser.close();
}
