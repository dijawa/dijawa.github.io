import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { browserZoom } from '../src/view-size.js';

// A maximised window on a 1920 × 1080 display.
const chrome=(scale,zoom,more={})=>({engine:'chromium',windows:true,dpr:scale*zoom,
  inner:Math.round(1920/scale/zoom),outer:Math.round(1920/scale)+16,screen:1080/scale,avail:1032/scale,bar:0,...more});
// Firefox stores the ratio as 60 divided by a whole number.
const ff=(scale,zoom,{bar=0,taskbar=48,...more}={})=>{
  const dpr=60/Math.round(60/(scale*zoom)),css=n=>Math.round(n/dpr);
  return {engine:'firefox',windows:true,dpr,inner:css(1920),outer:css(1936),screen:css(1080),
    avail:css(1080-taskbar*scale),bar:Math.round(bar*scale)/dpr,...more};
};

test('browser zoom is told apart from the display scaling of the system',()=>{
  for(const scale of [1,1.25,1.5,2])for(const zoom of [.5,.8,.9,1,1.1,1.25,1.5,2,3])
    assert.equal(browserZoom(chrome(scale,zoom)),zoom,`Chrome ${scale} ${zoom}`);
  for(const scale of [1,1.25,1.5,2])for(const zoom of [.5,.8,.9,1,1.1,1.2,1.5,2,3])
    assert.equal(browserZoom(ff(scale,zoom,{bar:17})),zoom,`Firefox ${scale} ${zoom}`);
  // Hidden scrollbars leave the taskbar.
  assert.equal(browserZoom(ff(1,1.5)),1.5);
  assert.equal(browserZoom(ff(1.5,1)),1);
  // With neither there is only the ratio, and a usual one counts as no zoom.
  assert.equal(browserZoom(ff(1.5,1,{taskbar:0})),1);
  assert.equal(browserZoom(ff(1,1.1,{taskbar:0})),1.1);
  // Docked tools narrow the page but don't zoom it.
  assert.equal(browserZoom(chrome(1,1,{inner:1200})),1);
  const mac={engine:'safari',mac:true,dpr:2,outer:1440};
  assert.equal(browserZoom({...mac,inner:1440}),1);
  assert.equal(browserZoom({...mac,inner:960}),1.5);
  assert.equal(browserZoom({...mac,inner:1080}),1);
});

test('the page undoes the zoom before the first paint and keeps no raw viewport units',()=>{
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  assert.match(html,/<!-- view-size:start -->\n<script>.*dioramaView.*<\/script>\n<!-- view-size:end -->/);
  assert.ok(html.indexOf('view-size:end')<html.indexOf('<canvas id="c">'));
  const css=html.slice(html.indexOf('<style>'),html.indexOf('</style>')).replace(/:root\{--vw[^}]*\}/,'');
  assert.doesNotMatch(css,/\d(?:vw|vh|dvh)\b/);
});
