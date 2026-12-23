import * as THREE from 'three';

// A made-up reading of fine dust, turned into the Indonesian air quality index
// (ISPU) with the limits of ministerial regulation 14 of 2020.
const limits=[[0,0],[15.5,50],[55.4,100],[150.4,200],[250.4,300],[500,500]];
const classes=[[50,'BAIK','#1d9a57'],[100,'SEDANG','#2f6fd0'],[200,'TIDAK SEHAT','#e2b21a'],[300,'SANGAT TIDAK SEHAT','#d2362f'],[Infinity,'BERBAHAYA','#2b2b30']];
export function ispu(dust){
  const i=Math.max(1,limits.findIndex(([p])=>dust<=p)),k=i<0?limits.length-1:i;
  const [p0,v0]=limits[k-1],[p1,v1]=limits[k];
  const value=Math.round(v0+(dust-p0)/(p1-p0)*(v1-v0)),[,name,color]=classes.find(([top])=>value<=top);
  return {value,name,color};
}
export function airQuality(mode,minutes){
  // Worst when the traffic is heavy and the air is still, best after rain.
  const bump=(h,w)=>Math.exp(-((((minutes/60-h+36)%24-12)/w)**2));
  const day=.8*bump(7.5,2.4)+.6*bump(20,3)-.7*bump(13.5,3);
  const [mean,swing]={smog:[118,26],rain:[13,3],storm:[9,2],cloud:[38,9]}[mode]??[33,10];
  const dust=Math.round(mean+swing*day);
  return {dust,...ispu(dust)};
}

// Position in scene metres and the direction the screen faces.
export const boards=[['hi',-1421,1487,1.05],['monas',-904,-508,0]];
export function airBoards(scene){
  const canvas=document.createElement('canvas');
  canvas.width=640;canvas.height=400;
  const map=new THREE.CanvasTexture(canvas),screen=new THREE.MeshBasicMaterial({map});
  map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
  const steel=new THREE.MeshLambertMaterial({color:0x46525c}),box=new THREE.BoxGeometry(),group=new THREE.Group();
  for(const [name,x,z,angle] of boards){
    const board=new THREE.Group(),part=(material,px,y,pz,w,h,d)=>{
      const mesh=new THREE.Mesh(box,material);
      mesh.position.set(px,y,pz);mesh.scale.set(w,h,d);mesh.castShadow=true;board.add(mesh);
    };
    for(const s of [-1,1])part(steel,s*2.6,2,0,.32,4,.32);
    part(steel,0,6.3,0,8.3,5.4,.5);
    const face=new THREE.Mesh(new THREE.PlaneGeometry(8,5),screen);
    face.position.set(0,6.3,.27);board.add(face);
    board.name='Papan udara '+name;board.position.set(x,1,z);board.rotation.y=angle;
    group.add(board);
  }
  scene.add(group);
  let shown;
  function draw(air){
    const c=canvas.getContext('2d');
    c.fillStyle='#0d1519';c.fillRect(0,0,640,400);
    c.textAlign='center';c.fillStyle='#e8eef0';c.font='700 38px "Segoe UI",system-ui,sans-serif';
    c.fillText('KUALITAS UDARA',320,54);
    c.fillStyle=air?.color??'#5b666c';c.fillRect(0,76,640,236);
    c.fillStyle=air?.color==='#e2b21a'?'#1b1a12':'#fff';
    c.font='800 150px "Segoe UI",system-ui,sans-serif';c.fillText(air?air.value:'--',320,220);
    c.font='800 '+(air?.name.length>12?42:54)+'px "Segoe UI",system-ui,sans-serif';c.fillText(air?air.name:'TIDAK ADA DATA',320,290);
    c.fillStyle='#b9c6cb';c.font='600 30px "Segoe UI",system-ui,sans-serif';
    c.fillText(air?'ISPU  ·  PM2,5  '+air.dust+' µg/m³':'ISPU',320,350);
    c.font='600 21px "Segoe UI",system-ui,sans-serif';c.fillText('ANGKA SIMULASI',320,384);
    map.needsUpdate=true;
  }
  return (air,height)=>{
    group.visible=height<1300;
    const key=air?air.value+air.name:'-';
    if(key===shown||!group.visible)return;
    shown=key;draw(air);
  };
}
