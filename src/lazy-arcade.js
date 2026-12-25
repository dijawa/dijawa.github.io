// Defer the game engine until the menu opens or a shared challenge starts.
export function lazyArcade(world){
  let pending,game,revision=0;
  const ready=()=>pending??=import('./arcade/index.js')
    .then(({createArcade})=>game=createArcade(world))
    .catch(error=>{pending=null;throw error;});
  return {
    ready,
    badge:id=>game?.badge(id)??'',
    tap:p=>game?.tap(p),
    close(){revision++;game?.close();},
    async open(id,tools,challenge){
      const ticket=++revision;
      try{await ready();}
      catch{
        if(ticket===revision)tools.paint('Permainan','Periksa koneksi dan coba lagi.',[tools.button('Tutup',tools.close)]);
        return;
      }
      if(ticket===revision)game.open(id,tools,challenge);
    }
  };
}
