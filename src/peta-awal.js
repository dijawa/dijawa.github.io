// The city under construction, in place of a loading screen: the real roads,
// water, parks and buildings around the camera spread from the middle, with
// cranes at work, while app.js builds the 3D scene. It reads the
// same files, uses the same camera and works for every place, so the scene can
// fade in over it. tools/inline-html.mjs puts this file inline in index.html. It
// normally runs in a worker and keeps moving while the page itself is busy.
import { decodeJakpus, ll, monasView, roadWidths, riverWidths } from './jakpus.js';
import { decodeView } from './share-view.js';

const rad=Math.PI/180,clip=4;

// The camera of main.js: the shared view in the address, or Monas.
export function lens(hash,w,h){
  const v=decodeView(hash),{center:[mx,mn],height,bearing,elevation,fov,aspect}=monasView;
  const s=v??{x:mx,y:0,z:-mn,height,bearing,elevation};
  const f=h/2/Math.tan(fov/2*rad),wide=v?1:Math.max(1,aspect/(w/h));
  const far=s.height/(2*Math.tan(fov/2*rad))*wide,e=s.elevation*rad,b=s.bearing*rad;
  // From the target to the camera, then the right and the up of the screen.
  const back=[Math.cos(e)*Math.sin(b),Math.sin(e),Math.cos(e)*Math.cos(b)];
  const right=[Math.cos(b),0,-Math.sin(b)],up=[-Math.sin(e)*Math.sin(b),Math.cos(e),-Math.sin(e)*Math.cos(b)];
  return {x:s.x,n:-s.z,height:s.height*wide,minutes:v?.minutes??461,w,h,f,
    // Metres east, north and up become pixels and a depth.
    to(x,n,y=0){
      const a=x-s.x,c=y-s.y,d=-n-s.z;
      const depth=far-(a*back[0]+c*back[1]+d*back[2]),k=f/depth;
      return [w/2+(a*right[0]+d*right[2])*k,h/2-(a*up[0]+c*up[1]+d*up[2])*k,depth];
    },
    // Where a pixel meets the ground, or null above the horizon.
    ground(px,py){
      const a=(px-w/2)/f,c=(h/2-py)/f,ray=i=>right[i]*a+up[i]*c-back[i],down=ray(1);
      if(down>-.01)return null;
      const t=(far*back[1]+s.y)/-down;
      return [s.x+far*back[0]+ray(0)*t,-(s.z+far*back[2]+ray(2)*t)];
    }};
}

// The ground in sight, as west, south, east, north.
export function reach(cam){
  const {w,h,x,n,height}=cam,most=Math.max(4000,height*6);
  const box=[Infinity,Infinity,-Infinity,-Infinity];
  for(const px of [0,w])for(const py of [0,h/2,h]){
    const p=cam.ground(px,py)??[x,n];
    const e=Math.max(x-most,Math.min(x+most,p[0])),q=Math.max(n-most,Math.min(n+most,p[1]));
    box[0]=Math.min(box[0],e);box[1]=Math.min(box[1],q);box[2]=Math.max(box[2],e);box[3]=Math.max(box[3],q);
  }
  return box;
}
const meets=(a,b,m=0)=>a[0]<b[2]+m&&a[2]>b[0]-m&&a[1]<b[3]+m&&a[3]>b[1]-m;
const extent=p=>{
  let a=1e9,b=1e9,c=-1e9,d=-1e9;
  for(let i=0;i<p.length;i+=2){a=Math.min(a,p[i]);c=Math.max(c,p[i]);b=Math.min(b,p[i+1]);d=Math.max(d,p[i+1]);}
  return [a,b,c,d];
};
export function unfold(row,unit){
  const out=new Array(row.length);
  for(let i=0,x=0,y=0;i<row.length;i+=2){x+=row[i];y+=row[i+1];out[i]=x*unit;out[i+1]=y*unit;}
  return out;
}

// Where the monument stands.
const [mx,mn]=ll(106.82715,-6.17539);
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const pick=(list,i)=>list[(Math.imul(i^0x9e3779b9,0x85ebca6b)>>>15)%list.length];
const tiles=[[176,92,62],[160,80,56],[188,108,74],[146,84,66],[170,120,92]],plain=[[196,190,178],[176,176,172],[206,200,190],[150,152,150]];
const towers=[[222,220,212],[196,204,208],[126,154,176],[210,200,184],[150,168,178]];

export function start({canvas,w,h,scale,hash,base,outline,calm}){
  canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
  // Drawn by the processor: the graphics card is busy with the 3D map.
  const g=canvas.getContext('2d',{alpha:false,willReadFrequently:true}),cam=lens(hash,w,h),box=reach(cam);
  const night=cam.minutes<330||cam.minutes>1110;
  const tint=night?[.21,.27,.44]:[1,1,1];
  const css=(c,k=1)=>`rgb(${c.map((v,i)=>Math.max(0,Math.min(255,v*k*tint[i]))|0)})`;
  const layer=()=>{
    const c=typeof OffscreenCanvas==='undefined'?document.createElement('canvas'):new OffscreenCanvas(1,1);
    c.width=canvas.width;c.height=canvas.height;
    const k=c.getContext('2d',{willReadFrequently:true});
    k.scale(scale,scale);
    return k;
  };
  // Sunlight from the east, low in the morning.
  const sun=[.8,.35],shade=[-1.1,-.5];
  const frame=typeof requestAnimationFrame==='function'?f=>requestAnimationFrame(f):f=>setTimeout(()=>f(performance.now()),16);

  // Part of a polygon may lie behind the camera in low views.
  function ring(k,pts,y=0){
    const out=[];
    let last=cam.to(pts[pts.length-2],pts[pts.length-1],y),lx=pts[pts.length-2],ln=pts[pts.length-1];
    for(let i=0;i<pts.length;i+=2){
      const x=pts[i],n=pts[i+1],p=cam.to(x,n,y);
      if(p[2]>clip!==last[2]>clip){
        const t=(clip+.01-last[2])/(p[2]-last[2]);
        out.push(cam.to(lx+(x-lx)*t,ln+(n-ln)*t,y));
      }
      if(p[2]>clip)out.push(p);
      last=p;lx=x;ln=n;
    }
    if(out.length<3)return;
    k.moveTo(out[0][0],out[0][1]);
    for(let i=1;i<out.length;i++)k.lineTo(out[i][0],out[i][1]);
    k.closePath();
  }
  // Roads keep their width on the ground, so each piece is a flat strip.
  // `least` is the smallest width in pixels.
  function line(k,pts,width,least=.7){
    if(!meets(extent(pts),box,width))return;
    for(let i=2;i<pts.length;i+=2){
      const ax=pts[i-2],an=pts[i-1],bx=pts[i],bn=pts[i+1],dx=bx-ax,dn=bn-an,l=Math.hypot(dx,dn);
      if(!l)continue;
      const depth=cam.to((ax+bx)/2,(an+bn)/2)[2],r=Math.max(width/2,least/2*Math.max(clip,depth)/cam.f)/l;
      const ox=-dn*r,on=dx*r,ex=dx*r*.45,en=dn*r*.45;
      const q=[ax-ex+ox,an-en+on,bx+ex+ox,bn+en+on,bx+ex-ox,bn+en-on,ax-ex-ox,an-en-on];
      if(q.every((v,j)=>j%2||cam.to(v,q[j+1])[2]>clip)){
        for(let j=0;j<8;j+=2){const p=cam.to(q[j],q[j+1]);j?k.lineTo(p[0],p[1]):k.moveTo(p[0],p[1]);}
        k.closePath();
      }else ring(k,q);
    }
  }
  const fill=(k,color,draw)=>{k.fillStyle=color;k.beginPath();draw();k.fill();};

  // The ground in three steps: bare land, the main roads, everything near by.
  const colors={sea:'#0f2f3a',land:'#757059',green:'#4d6b2a',lawn:'#7a8f38',wood:'#33521f',plaza:'#a8a697',water:'#1d4a50',minor:'#6d6e6b',major:'#54575a',rail:'#7d7263'};
  // Seen from high up, the 3D map has pale land with light roads.
  if(cam.height>9000)Object.assign(colors,{land:'#94846f',green:'#4f7433',major:'#cbbb98'});
  function ground(near,roads=true){
    const k=layer();
    k.fillStyle=colors.sea;k.fillRect(0,0,w,h);
    fill(k,colors.land,()=>{for(const p of outline.land)ring(k,p);});
    if(roads)for(const p of outline.green)if(meets(extent(p),box)&&!near?.covers(p))fill(k,colors.green,()=>ring(k,p));
    if(near)for(const [cls,list] of near.green)
      for(const rings of list){
        k.fillStyle=cls===5?colors.plaza:cls===4?colors.wood:cls===1?colors.lawn:colors.green;
        k.beginPath();for(const r of rings)ring(k,r);k.fill('evenodd');
      }
    const far=cam.height>9000;
    // One fill for each: a single shape with thousands of parts takes seconds.
    const area=(color,p)=>fill(k,color,()=>ring(k,p)),way=(color,...row)=>fill(k,color,()=>line(k,...row));
    for(const p of outline.water)if(meets(extent(p),box))area(colors.water,p);
    for(const p of near?.water??[])area(colors.water,p);
    for(const [p,width] of near?.streams??[])way(colors.water,p,width);
    for(const [p,width] of near?.minor??[])way(colors.minor,p,width,.5);
    for(const [p,width] of near?.major??[])way(colors.major,p,width);
    outline.roads.forEach((list,cls)=>{
      if(!roads||far&&cls>(cam.height>40000?0:2))return;
      for(const p of list)if(meets(extent(p),box,30)&&!near?.covers(p))way(colors.major,p,roadWidths[cls],far?1.6:.9);
    });
    for(const p of near?.rails??[])way(colors.rail,p,4.2);
    if(roads&&!far)for(const p of outline.rails)if(meets(extent(p),box,30)&&!near?.covers(p))way(colors.rail,p,4.2);
    if(near&&meets([mx-200,mn-200,mx+200,mn+200],box)){
      // The lawn around Monas with its four squares.
      const round=[];
      for(let i=0;i<40;i++){
        const a=i*Math.PI/20,r=178/Math.pow(Math.cos(a)**4+Math.sin(a)**4,.25);
        round.push(mx+r*Math.cos(a),mn+r*Math.sin(a));
      }
      fill(k,colors.lawn,()=>ring(k,round));
      fill(k,colors.plaza,()=>{for(const [x,n,a,b] of [[128,0,30,30],[-128,0,30,30],[0,128,30,30],[0,-128,30,30],[0,0,52,52],[0,0,105,7],[0,0,7,105]])
        ring(k,[mx+x-a,mn+n-b,mx+x+a,mn+n-b,mx+x+a,mn+n+b,mx+x-a,mn+n+b]);});
    }
    if(night){k.globalCompositeOperation='multiply';k.fillStyle='#3a4a78';k.fillRect(0,0,w,h);}
    return k.canvas;
  }

  // Buildings and trees, far ones first. Each corner has a foot and a top, and
  // the city grows by moving the tops.
  // Work starts in the middle and moves outwards.
  const reachOut=Math.max(300,cam.height*1.5),spread=2600;
  const start=(x,n,born,i)=>born+Math.min(1.3,Math.hypot(x-cam.x,n-cam.n)/reachOut)*spread+(i%23)*18;
  function solids(near,wave){
    const list=[];
    const add=(pts,height,roof,wall,foot=0,i=0)=>{
      const n=pts.length/2,a=new Float32Array(n*4);
      let depth=0,on=false,front=0,least=Infinity;
      for(let i=0;i<n;i++){
        const p=cam.to(pts[i*2],pts[i*2+1],foot),q=cam.to(pts[i*2],pts[i*2+1],foot+height);
        if(p[2]<clip||q[2]<clip)return;
        a.set([p[0],p[1],q[0],q[1]],i*4);
        depth=Math.max(depth,p[2]);
        if(p[2]<least){least=p[2];front=i;}
        if(p[0]>-20&&p[0]<w+20&&q[1]<h+20&&p[1]>-20)on=true;
      }
      if(!on)return;
      let turn=0;
      const lit=[],wide=[];
      for(let i=0,j=n-1;i<n;j=i++)turn+=pts[j*2]*pts[i*2+1]-pts[i*2]*pts[j*2+1];
      for(let i=0;i<n;i++){
        const j=(i+1)%n,dx=pts[j*2]-pts[i*2],dn=pts[j*2+1]-pts[i*2+1],l=Math.hypot(dx,dn)||1,s=turn>0?1:-1;
        wide.push(Math.max(1,Math.round(l/5)));
        lit.push(css(wall,.62+.38*Math.max(0,(dn*s*sun[0]-dx*s*sun[1])/l)));
      }
      const time=foot?1200:600+Math.min(1600,height*22);
      list.push({born:start(pts[0],pts[1],wave,i)+(foot?700+foot*14:0),time,x:pts[front*2],n0:pts[front*2+1],height,floors:Math.max(1,Math.round(height/4)),a,n,depth:depth-foot*.01,roof:css(roof),lit,wide,rows:night&&height>7&&foot===0?Math.floor(height/4.2):0});
    };
    for(const [pts,height,i] of near.buildings){
      const high=height>22,base=high?pick(towers,i):height>9?pick(plain,i):pick(i%4?tiles:plain,i);
      add(pts,height,mix(base,[255,250,235],high?.12:0),high?base:mix(base,[214,205,190],.6),0,i);
    }
    const square=r=>[mx-r,mn-r,mx+r,mn-r,mx+r,mn+r,mx-r,mn+r];
    const white=[232,228,216],gold=[236,186,62];
    if(meets(extent(square(23)),box)){
      add(square(33),4,white,white);add(square(22),13,white,white,4);
      add(square(5),98,white,white,17);add(square(8),4,white,white,115);add(square(3.5),13,gold,gold,119);
    }
    for(const [x,n,size,i] of near.trees){
      const p=cam.to(x,n,size*.55);
      if(p[2]<clip||p[0]<-9||p[0]>w+9||p[1]<-9||p[1]>h+9)continue;
      list.push({born:start(x,n,wave,i)+900,time:500,tree:true,x:p[0],y:p[1],r:size*.5*cam.f/p[2],depth:p[2],i:i%4});
    }
    return list;
  }
  const leaves=[[[31,58,20],[63,106,34]],[[38,68,23],[74,118,40]],[[27,53,19],[55,96,31]],[[44,74,24],[88,129,44]]].map(([dark,light])=>{
    const k=layer(),c=k.canvas;
    c.width=c.height=24;
    k.fillStyle=css(dark);k.beginPath();k.arc(12,12,12,0,7);k.fill();
    k.fillStyle=css(light);k.beginPath();k.arc(14.6,8.4,7.4,0,7);k.fill();
    return c;
  });
  const grow=(born,now,time)=>calm?1:Math.min(1,Math.max(0,(now-born)/time));
  const ease=t=>1-(1-t)**3,concrete=[css([186,182,172]),css([158,155,147]),css([232,158,48])];
  function raise(k,list,now){
    for(const o of list){
      const done=grow(o.born,now,o.time);
      if(!done)continue;
      // Floor by floor, in bare concrete. High ones have an orange deck on top.
      const t=o.tree?ease(done):Math.ceil(done*o.floors)/o.floors,raw=done<1;
      if(o.tree){
        const r=o.r*t;
        if(r>.4)k.drawImage(leaves[o.i],o.x-r,o.y-r,r*2,r*2);
        continue;
      }
      const {a,n}=o,x=i=>a[i*4]+(a[i*4+2]-a[i*4])*t,y=i=>a[i*4+1]+(a[i*4+3]-a[i*4+1])*t;
      let turn=0;
      for(let i=0,j=n-1;i<n;j=i++)turn+=x(j)*y(i)-x(i)*y(j);
      for(let i=0;i<n;i++){
        const j=(i+1)%n,ax=a[i*4],ay=a[i*4+1],bx=a[j*4],by=a[j*4+1];
        // Only walls that face the camera: their top edge runs the same way.
        if(((bx-ax)*(y(i)-ay)-(by-ay)*(x(i)-ax))*turn>0)continue;
        k.fillStyle=raw?concrete[i%2]:o.lit[i];
        k.beginPath();k.moveTo(ax,ay);k.lineTo(bx,by);k.lineTo(x(j),y(j));k.lineTo(x(i),y(i));k.fill();
        if(o.rows&&!raw)windows(k,o,i,[ax,ay,bx,by,x(j),y(j),x(i),y(i)]);
      }
      k.fillStyle=raw?concrete[o.height>14?2:0]:o.roof;k.beginPath();k.moveTo(x(0),y(0));
      for(let i=1;i<n;i++)k.lineTo(x(i),y(i));
      k.fill();
    }
  }
  // Tower cranes at the tallest works in sight, a little apart from each other.
  function site(list){
    const chosen=[];
    if(cam.height>2600)return chosen;
    for(const o of list.filter(o=>!o.tree&&o.a[0]>w*.04&&o.a[0]<w*.96&&o.a[1]>h*.12&&o.a[1]<h*.98).sort((a,b)=>b.height-a.height)){
      if(chosen.some(c=>Math.hypot(c.o.a[0]-o.a[0],c.o.a[1]-o.a[1])<Math.min(w,h)*.16))continue;
      chosen.push({o,arm:Math.max(16,Math.min(46,o.height*.5)),top:o.height+Math.max(9,Math.min(24,o.height*.3)),turn:chosen.length*1.7,way:chosen.length%2?1:-1});
      if(chosen.length===8)break;
    }
    return chosen;
  }
  function hoist(k,{o,arm,top,turn,way},now){
    const up=ease(grow(o.born-700,now,900));
    if(!up)return;
    const {x,n0:n}=o,z=top*up,a=turn+way*(calm?0:Math.sin(now/2600+turn)*1.3),e=Math.cos(a),q=Math.sin(a);
    const at=(r,y)=>cam.to(x+e*r,n+q*r,y),foot=cam.to(x,n),head=at(0,z);
    if(foot[2]<clip||head[2]<clip)return;
    const unit=cam.f/head[2],draw=(width,color,...points)=>{
      k.lineWidth=Math.max(.8,width*unit);k.strokeStyle=color;k.beginPath();
      points.forEach((p,i)=>i?k.lineTo(p[0],p[1]):k.moveTo(p[0],p[1]));k.stroke();
    };
    const yellow=night?'#c98f1c':'#f0ae1c',tip=at(arm,z),tail=at(-arm*.35,z),peak=at(0,z+arm*.2);
    draw(1.7,yellow,foot,peak);draw(1.3,yellow,tail,tip);draw(.35,yellow,tail,peak,tip);
    draw(3,'#5d5a52',at(-arm*.35,z),at(-arm*.22,z));
    // The load goes up and down along the jib.
    const r=arm*(.62+.2*Math.sin(now/1900+turn)),low=z-arm*(.35+.25*Math.sin(now/1300+turn));
    draw(.3,night?'#8a8a86':'#3c3f3d',at(r,z),at(r,low));draw(2.4,'#c2502c',at(r-1.4,low),at(r+1.4,low));
    if(night){k.fillStyle='#ff5a3c';k.beginPath();k.arc(peak[0],peak[1],Math.max(1.2,unit),0,7);k.fill();}
  }
  // About a third of the windows are lit at night.
  function windows(k,o,i,[ax,ay,bx,by,cx,cy,dx,dy]){
    const cols=o.wide[i],{rows}=o,a=Math.max(Math.abs(bx-ax),Math.abs(by-ay))/cols*.5,b=Math.abs(dy-ay)/rows*.5;
    if(a<.5||b<.5||cols*rows>900)return;
    k.fillStyle='#ffd88c';
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
      if((Math.imul(r*131+c*17+i*7+(o.depth|0),0x9e3779b1)>>>16)%10>3)continue;
      const u=(c+.5)/cols,v=(r+.5)/rows;
      k.fillRect((ax+(bx-ax)*u)*(1-v)+(dx+(cx-dx)*u)*v-a/2,(ay+(by-ay)*u)*(1-v)+(dy+(cy-dy)*u)*v-b/2,a,b);
    }
  }
  function shadows(near){
    const k=layer();
    k.fillStyle='#0a1a16';
    for(const [pts,height] of near.buildings){
      k.beginPath();
      const sx=shade[0]*Math.min(height,90),sn=shade[1]*Math.min(height,90);
      for(let i=0,j=pts.length-2;i<pts.length;j=i,i+=2){
        const q=[pts[j],pts[j+1],pts[i],pts[i+1],pts[i]+sx,pts[i+1]+sn,pts[j]+sx,pts[j+1]+sn];
        // One winding for all of them, or overlaps would cut holes.
        const turn=(q[2]-q[0])*(q[7]-q[1])-(q[3]-q[1])*(q[6]-q[0]);
        ring(k,turn>0?q:[q[6],q[7],q[4],q[5],q[2],q[3],q[0],q[1]]);
      }
      k.fill();
    }
    return k.canvas;
  }

  let things=[],cranes=[],busy=false,stopped=false,still=null,over=0;
  const floors=[],dark=[];
  // Each layer of the ground spreads from the middle like the works do.
  function spreadOut(image,born,now,alpha=1,time=spread){
    const part=calm?1:Math.min(1,(now-born)/time);
    if(part<=0)return;
    g.save();
    if(part<1){
      const r=Math.max(20,reachOut*1.4*part),around=[];
      for(let i=0;i<48;i++)around.push(cam.x+r*Math.cos(i*Math.PI/24),cam.n+r*Math.sin(i*Math.PI/24));
      g.scale(scale,scale);g.beginPath();ring(g,around);g.clip();g.setTransform(1,0,0,1,0,0);
    }
    g.globalAlpha=alpha;g.drawImage(image,0,0);
    g.restore();
  }
  function scene(now){
    for(const {image,born,time} of floors)spreadOut(image,born,now,1,time);
    for(const {image,born} of dark)spreadOut(image,born+900,now,.38);
    g.save();g.scale(scale,scale);raise(g,things,now);g.restore();
  }
  function paint(){
    busy=false;
    if(stopped)return;
    const now=performance.now();
    if(still)g.drawImage(still,0,0);else scene(now);
    if(!still&&now>over){
      // All built: from here on only the cranes move.
      still=layer().canvas;
      still.getContext('2d').setTransform(1,0,0,1,0,0);
      still.getContext('2d').drawImage(canvas,0,0);
    }
    g.save();g.scale(scale,scale);for(const c of cranes)hoist(g,c,now);g.restore();
    // Leave at least half of the time to the scripts of the page.
    if(!calm&&(!still||cranes.length))next(Math.max(still?45:16,performance.now()-now));
  }
  function next(wait=0){if(!busy){busy=true;setTimeout(()=>frame(paint),wait);}}
  outline={land:outline.land.map(p=>unfold(p,outline.unit)),water:outline.water.map(p=>unfold(p,outline.unit)),green:outline.green.map(p=>unfold(p,outline.unit)),
    rails:outline.rails.map(p=>unfold(p,outline.unit)),roads:outline.roads.map(l=>l.map(p=>unfold(p,outline.unit))),
    edge:unfold(outline.edge,outline.unit),tiles:outline.tiles};
  const begin=performance.now();
  floors.push({image:ground(null,false),born:-1e9},{image:ground(),born:begin,time:1300});
  over=begin+spread;paint();

  // The part around the camera comes first, the rest joins it when it is there.
  details(cam,box,outline,base,(near,fresh)=>{
    if(stopped)return;
    const image=ground(near),shadow=shadows(fresh),born=performance.now()+100;
    floors.push({image,born});dark.push({image:shadow,born});
    things=[...things,...solids(fresh,born)].sort((a,b)=>b.depth-a.depth);
    cranes=site(things);
    over=things.reduce((t,o)=>Math.max(t,o.born+o.time),born+spread+900);
    still=null;next();
  });
  return ()=>{stopped=true;};
}

const inside=(r,x,y)=>{
  let c=false;
  for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)
    if(r[i+1]>y!==r[j+1]>y&&x<(r[j]-r[i])*(y-r[i+1])/(r[j+1]-r[i+1])+r[i])c=!c;
  return c;
};

const empty=()=>({green:[],water:[],streams:[],minor:[],major:[],rails:[],buildings:[],trees:[]});

// The files of the city near the camera. The 3D map needs the same ones.
async function details(cam,box,outline,base,show){
  if(cam.height>6500)return;
  const bytes=async path=>new Uint8Array(await new Response((await fetch(base+path)).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const away=b=>Math.hypot(Math.max(b[1]-cam.x,0,cam.x-b[3]),Math.max(b[2]-cam.n,0,cam.n-b[4]));
  const rows=outline.tiles.filter(b=>meets(b.slice(1),box)).sort((a,b)=>away(a)-away(b)).slice(0,8);
  const seen=(pts,m=60)=>meets(extent(pts),box,m);
  const all=empty(),areas=[];
  all.covers=p=>areas.some(r=>inside(r,(p[0]+p[p.length-2])/2,(p[1]+p[p.length-1])/2));

  async function middle(){
    const D=decodeJakpus(await bytes('data/jakpus.bin.gz')),part=empty(),parks=new Map();
    part.area=[...D.boundary];
    for(const {cls,rings} of D.greens)if(seen(rings[0])){
      parks.set(cls,[...(parks.get(cls)??[]),rings]);
      if(cls!==5&&cls!==1)plant(part,rings);
    }
    part.green.push(...[...parks].sort((a,b)=>a[0]-b[0]));
    for(const [ring] of D.waterPolys)if(seen(ring))part.water.push(ring);
    for(const {cls,pts} of D.waterLines)part.streams.push([pts,riverWidths[cls]]);
    for(const {cls,pts} of D.roads)if(seen(pts))part[cls<5?'major':'minor'].push([pts,roadWidths[cls]]);
    for(const {pts} of D.rails)part.rails.push(pts);
    for(const {id,h,rings} of D.buildings)if(seen(rings[0]))part.buildings.push([rings[0],h,id]);
    for(let i=0;i<D.trees.length;i+=2)part.trees.push([D.trees[i],D.trees[i+1],9,i]);
    return part;
  }
  async function district([id,x0,n0,x1,n1]){
    const raw=await bytes('assets/metro/metro-'+id+'.bin.gz'),length=new DataView(raw.buffer).getUint32(0,true);
    const tile=JSON.parse(new TextDecoder().decode(raw.subarray(4,4+length))),part=empty();
    part.area=[x0,n0,x1,n0,x1,n1,x0,n1];
    part.green.push([0,tile.green.map(r=>[r])]);
    for(const r of tile.green)if(seen(r))plant(part,[r]);
    part.water.push(...tile.water);
    for(const [cls,pts] of tile.roads){
      if(!seen(pts))continue;
      if(cls===7)part.rails.push(pts);
      else if(cls===8)part.streams.push([pts,9]);
      else part[cls<5?'major':'minor'].push([pts,roadWidths[cls]]);
    }
    const blocks=new Int16Array(raw.buffer.slice(4+length));
    for(let j=0;j<blocks.length;j+=6){
      const x=tile.x+blocks[j]/2,n=tile.y+blocks[j+1]/2;
      if(x<box[0]-60||x>box[2]+60||n<box[1]-60||n>box[3]+60)continue;
      const a=blocks[j+4]/1000,c=Math.cos(a),s=Math.sin(a),u=blocks[j+2]/8,v=blocks[j+3]/8,pts=[];
      for(const [p,q] of [[-1,-1],[1,-1],[1,1],[-1,1]])pts.push(x+p*u*c-q*v*s,n+p*u*s+q*v*c);
      part.buildings.push([pts,blocks[j+5]/10,j]);
    }
    return part;
  }
  // Parks get trees in a loose grid.
  function plant(part,rings){
    const [a,b,c,d]=extent(rings[0]),step=Math.max(8,Math.sqrt((c-a)*(d-b)/2600));
    let i=0;
    for(let x=Math.max(a,box[0]);x<Math.min(c,box[2]);x+=step)for(let n=Math.max(b,box[1]);n<Math.min(d,box[3]);n+=step){
      const k=Math.imul(++i^0x5bd1e995,0x85ebca6b)>>>8,e=x+(k%97/97-.5)*step,q=n+(k%89/89-.5)*step;
      if(inside(rings[0],e,q)&&!rings.slice(1).some(h=>inside(h,e,q)))part.trees.push([e,q,8+k%5,k]);
    }
  }
  // Leave out what is too small to see, and keep trees off roads and houses.
  function tidy(part){
    const most=9000,taken=new Set(),mark=(x,n)=>taken.add(Math.round(x/8)*65536+Math.round(n/8));
    if(part.buildings.length>most){
      const worth=([p,height])=>{
        const e=extent(p);
        return (e[2]-e[0]+height)/(300+Math.hypot(p[0]-cam.x,p[1]-cam.n));
      };
      part.buildings=part.buildings.map(b=>[worth(b),b]).sort((a,b)=>b[0]-a[0]).slice(0,most).map(r=>r[1]);
    }
    if(cam.height>3000){part.trees=[];return part;}
    for(const [p] of [...part.major,...part.minor,...part.streams])for(let i=2;i<p.length;i+=2){
      const steps=Math.ceil(Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1])/6);
      for(let j=0;j<=steps;j++)mark(p[i-2]+(p[i]-p[i-2])*j/steps,p[i-1]+(p[i+1]-p[i-1])*j/steps);
    }
    for(const [p] of part.buildings){
      const [a,b,c,d]=extent(p);
      for(let x=a;x<=c+4;x+=8)for(let n=b;n<=d+4;n+=8)mark(x,n);
    }
    // Some trees in yards as well.
    const [a,b,c,d]=extent(part.area),west=Math.max(a,box[0]),south=Math.max(b,box[1]),east=Math.min(c,box[2]),north=Math.min(d,box[3]);
    const yards=Math.min(6000,(east-west)*(north-south)/380);
    for(let i=0;i<yards;i++){
      const k=Math.imul(i^0x3c6ef372,0x9e3779b1)>>>0,q=Math.imul(k^0x85ebca6b,0xc2b2ae35)>>>0;
      const x=west+(east-west)*k/4294967296,n=south+(north-south)*q/4294967296;
      if(inside(part.area,x,n)&&!part.water.some(r=>inside(r,x,n)))part.trees.push([x,n,6+k%4,k%997]);
    }
    // The lawn and the four walks around Monas stay open.
    const open=(x,n)=>{
      const e=Math.abs(x-mx),q=Math.abs(n-mn);
      return Math.max(e,q)<215&&(Math.min(e,q)<29||Math.hypot(e,q)<155);
    };
    part.trees=part.trees.filter(([x,n])=>!taken.has(Math.round(x/8)*65536+Math.round(n/8))&&!open(x,n));
    return part;
  }
  function join(parts){
    const fresh=empty();
    for(const part of parts){
      if(!part)continue;
      tidy(part);areas.push(part.area);
      for(const key of Object.keys(fresh)){
        for(const v of part[key]){fresh[key].push(v);if(key!=='buildings'&&key!=='trees')all[key].push(v);}
      }
    }
    if(fresh.major.length||fresh.minor.length||fresh.buildings.length)show(all,fresh);
  }
  const load=promise=>promise.catch(()=>null);
  const inCentre=inside(outline.edge,cam.x,cam.n);
  const jobs=[...(meets(extent(outline.edge),box)?[middle]:[]),...rows.map(row=>()=>district(row))];
  if(!inCentre&&jobs[0]===middle&&jobs.length>1)jobs.splice(1,0,jobs.shift());
  if(!jobs.length)return;
  join([await load(jobs[0]())]);
  join(await Promise.all(jobs.slice(1).map(job=>load(job()))));
}

if(typeof document==='undefined'&&typeof self!=='undefined')self.onmessage=({data})=>start(data);
