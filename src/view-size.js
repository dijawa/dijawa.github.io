// Keep the interface the same size on screen at any browser zoom. The body gets
// the inverse zoom, and everything inside works in the pixels it would have at
// 100%: view.w and view.h replace innerWidth and innerHeight, and pointer
// positions are multiplied by view.zoom.
//
// tools/inline-view-size.mjs also puts this file inline in index.html, so that the
// first paint already has the right size. Both copies share one object.

const near=(a,b,part)=>Math.abs(a/b-1)<part;
const chromium=[.25,1/3,.5,2/3,.75,.8,.9,1,1.1,1.25,1.5,1.75,2,2.5,3,4,5];
const firefox=[.3,.5,2/3,.8,.9,1,1.1,1.2,4/3,1.5,1.7,2,2.4,3,4,5];
const safari=[.5,.75,.85,1,1.15,1.25,1.5,1.75,2,2.5,3];

// No browser reports its zoom, and devicePixelRatio also holds the display
// scaling of the system. Split the two with something zoom doesn't change.
export function browserZoom({engine,mac,windows,dpr,inner,outer,screen,avail,bar}){
  const scales=mac?[1,2]:[1,1.25,1.5,1.75,2,2.25,2.5,3,3.5,4];
  if(engine==='safari'){
    // The pixel ratio stays put here, but the outer width does too.
    return safari.find(z=>near(outer/inner,z,.03))??1;
  }
  // Every zoom level that leaves a display scaling the system offers.
  // Firefox rounds the ratio to 60 over a whole number.
  const match=engine==='firefox'?ratio=>Math.abs(60/dpr-60/ratio)<.8:ratio=>near(dpr,ratio,.012);
  const options=(engine==='firefox'?firefox:chromium).flatMap(zoom=>
    scales.filter(scale=>match(scale*zoom)).map(scale=>({zoom,scale})));
  if(!options.length)return 1;
  const closest=error=>options.reduce((a,b)=>error(b)<error(a)?b:a);
  if(engine==='chromium'){
    return outer?closest(o=>Math.abs(Math.log(outer/inner/o.zoom))).zoom:1;
  }
  // Firefox zooms the outer size as well. Its scrollbars and the Windows
  // taskbar keep their size in device pixels.
  const fits=(size,sizes)=>options.filter(o=>sizes.some(s=>Math.abs(size-s*o.scale)<1.6));
  const taskbar=windows?(screen-avail)*dpr:0;
  for(const [size,sizes] of [[bar*dpr,mac?[15,16]:windows?[17]:[12,14]],[taskbar,[48]],[taskbar,[40]]]){
    const found=size>4?fits(size,sizes):[];
    if(found.length===1)return found[0].zoom;
  }
  // No clue left: a usual display scaling means no zoom.
  return (options.find(o=>o.zoom===1)??options.reduce((a,b)=>a.scale<b.scale?a:b)).zoom;
}

function scrollbar(){
  const box=document.createElement('div');
  box.style.cssText='position:fixed;visibility:hidden;width:90px;height:90px;overflow:scroll;scrollbar-width:auto';
  // Outside the body, whose own zoom would change the result.
  document.documentElement.append(box);
  const width=box.offsetWidth-box.clientWidth;
  box.remove();
  return width;
}

function measure(){
  // Phones and tablets pinch instead, which leaves the layout alone.
  if(matchMedia('(pointer: coarse)').matches)return 1;
  const engine='mozInnerScreenX' in window?'firefox':/^Apple/.test(navigator.vendor)?'safari':'chromium';
  return browserZoom({engine,mac:/Mac/.test(navigator.platform),windows:/Win/.test(navigator.platform),
    dpr:devicePixelRatio,inner:innerWidth,outer:outerWidth,screen:screen.height,avail:screen.availHeight,
    bar:engine==='firefox'?scrollbar():0});
}

function create(){
  const view={w:1,h:1,zoom:1};
  if(typeof document==='undefined'){
    // Node tests set the window size themselves.
    return Object.defineProperties(view,{w:{get:()=>globalThis.innerWidth},h:{get:()=>globalThis.innerHeight}});
  }
  // Media queries look at the real window, so move their limits instead.
  const queries=[];
  const collect=rules=>{
    for(const rule of rules){
      if(rule.media&&/\d+px/.test(rule.media.mediaText))queries.push([rule,rule.media.mediaText]);
      if(rule.cssRules)collect(rule.cssRules);
    }
  };
  for(const sheet of document.styleSheets)collect(sheet.cssRules);
  const root=document.documentElement.style;
  let applied=1;
  function update(){
    const zoom=measure();
    Object.assign(view,{zoom,w:innerWidth*zoom,h:innerHeight*zoom});
    if(zoom!==applied){
      document.body.style.zoom=zoom===1?'':1/zoom;
      for(const [rule,text] of queries)
        rule.media.mediaText=text.replace(/([\d.]+)px/g,(_,n)=>(n/zoom).toFixed(3)+'px');
      applied=zoom;
    }
    for(const [name,size] of [['--vw',view.w],['--vh',view.h],['--dvh',view.h]]){
      if(zoom===1)root.removeProperty(name);
      else root.setProperty(name,size/100+'px');
    }
  }
  update();
  // Before any other resize listener reads the size.
  addEventListener('resize',update,{capture:true});
  return view;
}

export const view=globalThis.dioramaView??=create();
