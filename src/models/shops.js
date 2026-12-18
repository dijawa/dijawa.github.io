const red=0xd53332,blue=0x185798,green=0x009454,yellow=0xf3bd2d,white=0xfff6e6;
const coal=0x273544,glass=0x386478;

// The final three colours are the fascia bands, top to bottom.
export const brands={
  mini:['Minimarket','#266466',0x266466,white,0xe99d47],
  indomaret:['Indomaret','#174884',red,yellow,blue],
  indomaretpoint:['Indomaret Point','#184578',red,yellow,blue],
  alfamart:['Alfamart','#b82028',red,yellow,blue],
  alfamidi:['Alfamidi','#b4262f',blue,yellow,red],
  familymart:['FamilyMart','#066eaa',green,white,0x1195cd],
  lawson:['LAWSON','#0061ab',blue,white,blue],
  kimia:['Kimia Farma','#154f93',blue,0xf48125,white],
  k24:['Apotek K-24','#177f3b',green,red,yellow]
};

export function motorcycle(box,x,z,color){
  for(const s of [-1,1])box(coal,x,1.43,z+.61*s,.18,.56,.56);
  box(color,x,1.77,z,.48,.45,1.45);
  box(coal,x,2.01,z-.15,.44,.13,.88);
  box(color,x,2.11,z+.57,.55,.52,.31);
  box(white,x,2.19,z+.74,.35,.16,.04);
  box(coal,x,2.3,z+.51,.78,.08,.09);
}

export function shop({box,light,text,detail},key){
  const [name,bg,...bands]=brands[key]??brands.mini;
  const pharmacy=key==='kimia'||key==='k24';
  const cafe=key==='indomaretpoint'||key==='familymart'||key==='lawson';
  box(0xaaa39a,0,.79,0,14,.7,12);
  if(detail){
    box(white,0,3.6,-2.86,13,5,5.78);
    for(const s of [-1,1]){
      box(white,s*3.6,3.6,.87,5.8,5,1.76);
      box(glass,s*3.35,3.12,1.78,5.3,3.78,.16);
    }
    box(coal,0,2.89,.07,1.4,3.52,.06);
    box(white,0,5.4,.87,1.4,1.4,1.76);
  }else{
    box(white,0,3.6,-2,13,5,7.5);
    box(glass,0,3.12,1.78,12,3.78,.16);
  }
  box(0x646c71,0,6.11,-2,13.2,.22,7.65);
  box(white,0,5.08,2.56,13.6,.27,2);
  for(let i=0;i<3;i++)light(bands[i],0,6.12-i*.34,3.49,13.58,.34,.21);
  box(coal,5.5,4.04,5.16,.18,6,.18);
  light(bands[0],5.5,6.4,5.16,2.6,1.15,.31);
  if(!detail)return;
  text(name,bg,0,5.8,3.69,6.35,1.27);
  text(name,bg,5.5,6.4,5.34,2.57,.85);
  for(const s of [-1,1]){
    box(white,s*6.36,3,3.32,.21,4.1,.21);
    light(0xffe9bd,s*3,4.86,2.85,4,.1,.26);
    box(0xbcdadd,s*.69,3,1.9,.075,3.5,.12);
    for(let i=0;i<4;i++){
      const x=s*(1.35+i*1.02);
      box(white,x,3.18,1.92,.072,3.67,.12);
      for(let j=0;j<3;j++){
        box(white,x+.5*s,1.66+j*.64,1.96,.96,.1,.27);
        for(let b=0;b<3;b++)box([red,yellow,green,0xe7dfce,blue][(b+i+2*j)%5],
          x+s*(.22+b*.27),1.93+j*.64,1.94,.21,.4,.14);
      }
    }
  }
  if(pharmacy){
    light(green,-5.25,5.83,3.65,1.23,.43,.18);
    light(green,-5.25,5.83,3.65,.43,1.23,.18);
  }else{
    box(blue,-5.35,2.37,2.48,1.26,2.47,1.06);
    light(0x81c4d0,-5.35,2.59,3.04,.82,.63,.07);
    text('ATM','#104d87',-5.35,3.36,3.05,1.08,.39);
  }
  for(let i=0;i<(cafe?2:4);i++)motorcycle(box,1.57+i*1.02,4.51,[red,coal,white,blue][i]);
  if(cafe){
    for(const x of [-3,-1]){
      box(0xa8683a,x,2,4.36,1.15,.13,.83);
      box(coal,x,1.56,4.36,.11,.86,.11);
      for(const s of [-1,1])box(bands[0],x,1.4,4.36+s*.71,.5,.58,.5);
    }
  }
}
