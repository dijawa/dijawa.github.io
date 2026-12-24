import { offerLink } from './dialog.js';
import { LON0, LAT0, KX, KY } from './jakpus.js';

const skies=['sun','cloud','rain','storm','smog'];

// Camera, clock and any weather picked by hand, short enough for a chat message.
export function encodeView({x,y,z,height,bearing,elevation,minutes,weather}){
  const n=(v,d)=>String(+v.toFixed(d));
  const m=Math.floor(minutes);
  const row=[n(LAT0-z/KY,6),n(LON0+x/KX,6),n(y,1),n(height,1),n((bearing%360+360)%360,1),n(elevation,1)];
  return '#lihat='+row.join(',')+'&jam='+String(Math.floor(m/60)).padStart(2,'0')+String(m%60).padStart(2,'0')+
    (skies.includes(weather)?'&cuaca='+weather:'');
}

// Anyone can edit a link, so reject values the camera could not have produced.
export function decodeView(hash){
  const query=new URLSearchParams(hash.replace(/^#/,''));
  const row=(query.get('lihat')??'').split(',');
  const v=row.map(Number);
  if(v.length!==6||row.some(s=>!s.trim())||!v.every(Number.isFinite))return null;
  const [lat,lon,y,height,bearing,elevation]=v;
  if(lat<-9.5||lat>-4.8||lon<104.5||lon>116||y<-50||y>1200||height<8||height>1300000||
    Math.abs(bearing)>360||elevation<5||elevation>90)return null;
  const view={x:(lon-LON0)*KX,y,z:(LAT0-lat)*KY,height,bearing,elevation};
  const time=/^([01]\d|2[0-3])([0-5]\d)$/.exec(query.get('jam')??'');
  if(time)view.minutes=time[1]*60+ +time[2];
  if(skies.includes(query.get('cuaca')))view.weather=query.get('cuaca');
  return view;
}

let timer;
export function toast(text,ms=2600){
  const el=document.getElementById('toast');
  el.textContent=text;
  el.hidden=false;
  clearTimeout(timer);
  timer=setTimeout(()=>{el.hidden=true;},ms);
}

// The system share sheet on phones, the clipboard elsewhere.
export async function shareLink(url,title){
  if(navigator.share&&matchMedia('(pointer: coarse)').matches){
    try{await navigator.share({title,url});return;}
    catch(e){if(e.name==='AbortError')return;}
  }
  try{
    await navigator.clipboard.writeText(url);
    toast('Tautan disalin');
  }catch{
    if(await offerLink(url))toast('Tautan disalin');
  }
}

// A result to paste in a chat, with line breaks and the address at the end.
export async function shareText(text){
  if(navigator.share&&matchMedia('(pointer: coarse)').matches){
    try{await navigator.share({text});return;}
    catch(e){if(e.name==='AbortError')return;}
  }
  try{
    await navigator.clipboard.writeText(text);
    toast('Hasil disalin, tinggal tempel di chat');
  }catch{
    if(await offerLink(text))toast('Hasil disalin');
  }
}
