// The "Tentang" popup. Its text is in index.html, and its pictures load when it opens.
// Views: x, z, height, bearing, elevation, y, the same as in the pictures.
export const cityViews={
  jakarta:[-884,-640,340,48,25,62],
  bogor:[-4180,46071,228,-153,32,7],
  depok:[-597.6,20339.8,163,7.8,40,13.9],
  tangerang:[-22332,-1605,128,190,30,7.9],
  bekasi:[17841,5035,112,26,28,12],
  bandung:[86727,79741,150,200,30,14],
};

export function createAbout({onOpen,go,guide}){
  const box=document.getElementById('about');
  const open=()=>{onOpen();box.showModal();box.scrollTop=0;};
  for(const id of ['aboutOpen','aboutLink'])document.getElementById(id).onclick=open;
  document.getElementById('aboutClose').onclick=()=>box.close();
  document.getElementById('guideOpen').onclick=()=>{box.close();guide();};
  // Shortcuts must not reach the map behind it.
  box.addEventListener('keydown',e=>e.stopPropagation());
  box.addEventListener('click',e=>{
    const city=e.target.closest('[data-city]');
    if(city)go(cityViews[city.dataset.city]);
    if(city||e.target===box)box.close();
  });
}
