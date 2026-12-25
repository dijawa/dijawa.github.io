import { familyCars } from './models/fleet.js';

const hash=(a,b)=>{let x=Math.imul(a^(b*0x9e3779b9),0x85ebca6b);x^=x>>>13;x=Math.imul(x,0xc2b2ae35);return (x^x>>>16)>>>0;};
const roll=(id,n)=>hash(id,n)/4294967296;

/**
 * Temper of a driver. pace is the share of the usual speed, gap the headway, eager how soon they change lanes
 * (a leader slower than this share of their own speed), and patience the seconds behind a standing car before they flash.
 */
export const tempers={
  sabar:{label:'santai',pace:.84,gap:1.3,push:.85,eager:.45,patience:Infinity},
  biasa:{label:'biasa',pace:1,gap:1,push:1,eager:.74,patience:14},
  buru:{label:'buru-buru',pace:1.14,gap:.78,push:1.25,eager:.9,patience:5}
};
export function temperOf(id,type){
  const r=roll(id,7);
  if(/^(ambulance|patwal|truckFire)$/.test(type))return tempers.biasa;
  if(/^(truck|semi|bus)/.test(type))return r<.6?tempers.sabar:tempers.biasa;
  const hasty=type==='motoSport'||type==='motoOjol'||type==='angkot'?.45:type==='patwal'?0:.22;
  return r<.26?tempers.sabar:r>1-hasty?tempers.buru:tempers.biasa;
}

// Named places by square, so that a driver can pick one in the neighbourhood.
const size=1500;
export function placeIndex(places){
  const grid=new Map();
  for(const p of places){
    if(!p.name||!Number.isFinite(p.x+p.z))continue;
    const k=Math.floor(p.x/size)+','+Math.floor(-p.z/size);
    if(!grid.has(k))grid.set(k,[]);
    grid.get(k).push(p);
  }
  return (x,n,seed,near=400,far=4500)=>{
    for(let i=0;i<9;i++){
      const a=roll(seed,i)*6.2832,r=near+roll(seed,i+50)*(far-near)*.6,u=x+Math.cos(a)*r,v=n+Math.sin(a)*r;
      const rows=grid.get(Math.floor(u/size)+','+Math.floor(v/size));
      if(!rows)continue;
      const p=rows[hash(seed,i+99)%rows.length],d=Math.hypot(p.x-x,p.z+n);
      if(d>near&&d<far)return {x:p.x,n:-p.z,name:p.name};
    }
  };
}

function goal(v,find,near,far){
  const seed=hash(v.id,v.legs+11),found=find?.(v.x,v.n,seed,near,far);
  if(found)return found;
  const a=roll(seed,1)*6.2832,r=near+(far-near)*.5;
  return {x:v.x+Math.cos(a)*r,n:v.n+Math.sin(a)*r,name:null};
}

// Vehicles that carry strangers look for one, pick them up and bring them somewhere.
export const hired=type=>type==='motoOjol'||type==='taxi';

/** The next leg of a journey. A leg ends with a stop for passengers, or on arrival. */
export function nextLeg(v,find){
  const {type}=v,first=v.trip===undefined;
  v.legs=(v.legs??-1)+1;
  const trip=v.trip={task:'pergi',to:null,end:Infinity};
  if(hired(type)){
    // Start anywhere in the cycle, so a street shows every stage of it at once.
    v.stage=first?v.id%3:(v.stage+1)%3;
    trip.task=['cari','jemput','antar'][v.stage];
    if(trip.task==='antar')trip.to=goal(v,find,500,3500);
    trip.end=v.mileage+(trip.task==='antar'?500+v.id%900:90+hash(v.id,v.legs)%260);
    v.pickup=trip.task==='cari'?Infinity:trip.end;
  }else if(type==='angkot'||type==='mikro')trip.task='trayek';
  else if(/^(ambulance|patwal|truckFire)$/.test(type)){trip.task='darurat';trip.to=goal(v,find,900,4500);}
  else if(/^(semi|truck|boxvan|pikap|motoCargo)/.test(type)){trip.task='kirim';trip.to=goal(v,find,1500,4500);}
  else if(type.startsWith('bus'))trip.task='trayek';
  else{trip.task=v.legs%2?'pulang':'pergi';trip.to=goal(v,find,600,4500);}
  v.plan=null;
}

/** Call now and then while driving: picks a new goal once this one is reached. */
export function follow(v,find){
  if(!v.trip)nextLeg(v,find);
  const {trip}=v;
  if(trip.task==='cari'?v.mileage>trip.end:trip.done||!hired(v.type)&&trip.to&&Math.hypot(trip.to.x-v.x,trip.to.n-v.n)<130)nextLeg(v,find);
}

/** How much a driver dislikes to head for (ux,un), from 0 towards the goal to 2 away from it. */
export function away(v,ux,un){
  const to=v.trip?.to;
  if(!to)return 1;
  const x=to.x-v.x,n=to.n-v.n;
  return 1-(x*ux+n*un)/(Math.hypot(x,n)||1);
}

const names={mpv:'Avanza',veloz:'Veloz',car:'Xpander',innova:'Innova',hatch:'Brio',calya:'Calya',brv:'BR-V',hrv:'HR-V',crv:'CR-V',ertiga:'Ertiga',stargazer:'Stargazer',
  rush:'Rush',raize:'Raize',suv:'Fortuner',pajero:'Pajero Sport',sedan:'Camry',mpvLux:'Alphard',evMicro:'Air ev',pickup:'Hilux',pikap:'Pikap',taxi:'Taksi',motoOjol:'Ojol',
  angkot:'Angkot',mikro:'Mikrotrans',semi:'Trailer',truckTank:'Truk tangki',truckMixer:'Truk molen',truckDump:'Dump truck',truckSampah:'Truk sampah',truckFire:'Damkar',
  ambulance:'Ambulans',patwal:'Polisi',boxvan:'Mobil boks',vanCommuter:'HiAce',bajaj:'Bajaj',bajajOrg:'Bajaj',andong:'Andong',dokar:'Dokar',becak:'Becak',becakJogja:'Becak'};

/** One line about what this driver is doing. */
export function story(v){
  const {type,trip}=v;
  if(!trip)return null;
  const who=names[type]??(/^(moto|bebek)/.test(type)?'Pemotor':type.startsWith('truck')?'Truk':type.startsWith('bus')?'Bus':'Mobil');
  const to=trip.to?.name?' ke '+trip.to.name:'';
  const what=trip.task==='cari'?type==='taxi'?'mencari penumpang':'menunggu pesanan':trip.task==='jemput'?'menjemput penumpang':
    trip.task==='antar'?'mengantar penumpang'+to:trip.task==='kirim'?'mengirim barang'+to:trip.task==='darurat'?'menuju panggilan darurat':
    trip.task==='trayek'?v.stop?'menaikkan penumpang':'menyusuri trayek':trip.task==='pulang'&&!to?'pulang':to?'menuju'+to.slice(3):'dalam perjalanan';
  const mood=v.temper===tempers.buru?', buru-buru':v.temper===tempers.sabar&&familyCars.has(type)?', santai':'';
  return who+' '+what+mood;
}
