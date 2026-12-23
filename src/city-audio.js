const random = (a,b) => a + (b-a)*Math.random();
const pan = x => Math.max(-1,Math.min(1,x));
const channels = ['car','moto','horn','bird','night','rain','siren','fireworks','crowd'];

export function soundMix(roads,weather,hour,height,drops=1) {
  const total=roads.car+roads.moto;
  const distance=Math.max(0,1-height/5000)/(1+height/1900);
  const day=hour>=5 && hour<18.5;
  const dawn=hour>=5 && hour<9;
  const wet=weather==='storm' ? 1.6 : weather==='rain' ? drops : 0;
  const nature=distance/(1+total/180);
  return {
    car:distance*Math.sqrt(roads.car/(roads.car+6)),
    moto:distance*Math.sqrt(roads.moto/(roads.moto+5)),
    horn:distance*Math.min(1,total/8),
    siren:distance*(roads.siren||0),
    crowd:distance*(roads.crowd||0),
    fireworks:Math.max(0,1-height/3600),
    bird:day && !wet ? nature*(dawn ? 1 : .7) : 0,
    night:!day && weather!=='storm' ? nature*(wet ? .55 : 1) : 0,
    rain:wet,
    side:total ? pan(roads.pan/total) : 0,
    jam:roads.level,
    storm:weather==='storm'
  };
}

// A small number of shared layers for the city. Short voices stop themselves
// on the audio clock so their pitch and rhythm are independent of frame rate.
export function createCityMixer(ctx) {
  const master=ctx.createGain();
  master.gain.value=0;
  master.connect(ctx.destination);
  const buses={}, next={};
  for (const key of channels) {
    const bus=buses[key]=ctx.createGain();
    bus.gain.value=0;
    bus.connect(master);
    next[key]=0;
  }
  // Answers to a tap play at full level, whatever the street noise is.
  const direct=ctx.createGain();
  direct.gain.value=.8;
  direct.connect(master);
  next.horn=ctx.currentTime+random(3,6);
  next.moto=ctx.currentTime+.85;
  next.bird=ctx.currentTime+.45;
  const noise=ctx.createBuffer(2,ctx.sampleRate*4,ctx.sampleRate);
  for (let i=0;i<2;i++) {
    const data=noise.getChannelData(i);
    for (let j=0;j<data.length;j++) data[j]=random(-1,1);
  }
  function noiseLayer(bus,type,hz,q,volume) {
    const source=ctx.createBufferSource(), filter=ctx.createBiquadFilter(), gain=ctx.createGain();
    source.buffer=noise;
    source.loop=true;
    filter.type=type;
    filter.frequency.value=hz;
    filter.Q.value=q;
    gain.gain.value=volume;
    source.connect(filter).connect(gain).connect(bus);
    source.start(0,random(0,4));
    return gain.gain;
  }
  // Tyre hiss and distant engines underneath individual passing vehicles.
  noiseLayer(buses.car,'lowpass',210,.8,.22);
  noiseLayer(buses.car,'bandpass',850,.85,.054);
  noiseLayer(buses.moto,'bandpass',245,1.25,.12);
  noiseLayer(buses.rain,'lowpass',3800,.55,.074);
  const rumble=noiseLayer(buses.rain,'lowpass',105,1.1,0);

  function harmonics(values) {
    return ctx.createPeriodicWave(new Float32Array(values.length),Float32Array.from(values));
  }
  const engine=harmonics([0,.64,1,.44,.54,.19,.13,.07,.05]);
  const bike=harmonics([0,.75,.61,1,.43,.62,.3,.23,.18,.14,.12,.08,.05,.04,.02]);
  const horn=harmonics([0,1,.72,.49,.23,.27,.13,.08]);
  const frog=harmonics([0,.4,1,.26,.49,.09]);
  function note(bus,wave,start,duration,hz,volume,left,right=left,attack=.12) {
    const osc=ctx.createOscillator(), gain=ctx.createGain(), stereo=ctx.createStereoPanner();
    if (wave!=='sine') osc.setPeriodicWave(wave);
    osc.frequency.setValueAtTime(hz[0],start);
    for (let i=1;i<hz.length;i++) osc.frequency.exponentialRampToValueAtTime(hz[i],start+duration*i/(hz.length-1));
    gain.gain.setValueAtTime(0,start);
    gain.gain.linearRampToValueAtTime(volume,start+duration*attack);
    gain.gain.linearRampToValueAtTime(volume*.82,start+duration*.65);
    gain.gain.linearRampToValueAtTime(0,start+duration);
    stereo.pan.setValueAtTime(pan(left),start);
    stereo.pan.linearRampToValueAtTime(pan(right),start+duration);
    osc.connect(gain).connect(stereo).connect(bus);
    osc.start(start);
    osc.stop(start+duration);
  }
  // A protest: the murmur of hundreds of people, and voices shaped by the
  // formants of an open vowel. The speaker sounds through a megaphone.
  const murmur=[[430,1.1,.16],[820,1.6,.1],[1500,1.3,.045]].map(([hz,q,volume])=>
    [noiseLayer(buses.crowd,'bandpass',hz,q,volume),volume]);
  const voice=harmonics([0,1,.86,.72,.63,.55,.47,.4,.34,.29,.25,.21,.18,.15,.13,.11]);
  function throat(formants,bus=buses.crowd) {
    const input=ctx.createGain();
    for(const [hz,q,volume] of formants) {
      const filter=ctx.createBiquadFilter(),gain=ctx.createGain();
      filter.type='bandpass';filter.frequency.value=hz;filter.Q.value=q;gain.gain.value=volume;
      input.connect(filter).connect(gain).connect(bus);
    }
    return input;
  }
  const mouths=throat([[640,2.6,1],[1120,4,.7],[2500,5,.25]]),megaphone=throat([[1350,2.2,1.1],[2200,3,.5]]);
  const syllable=(bus,t,length,hz,volume,side)=>note(bus,voice,t,length,[hz*.93,hz*1.06,hz,hz*.86],volume,side,side,.16);
  function clap(t,volume,side,bus=buses.crowd) {
    const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain(),stereo=ctx.createStereoPanner();
    source.buffer=noise;filter.type='bandpass';filter.frequency.value=random(1100,1900);filter.Q.value=1.4;
    gain.gain.setValueAtTime(volume,t);
    gain.gain.exponentialRampToValueAtTime(.0008,t+.07);
    stereo.pan.value=side;
    source.connect(filter).connect(gain).connect(stereo).connect(bus);
    source.start(t,random(0,3.5));source.stop(t+.08);
  }
  // One call by the speaker and the answer of the crowd. Returns its length.
  let calls=0;
  function chant(t) {
    const beat=.3,count=calls++%3===2?3:4,base=random(165,190);
    for(const [gain,volume] of murmur) {
      gain.setTargetAtTime(volume*random(.75,1),t,.5);
      gain.setTargetAtTime(volume*1.7,t+count*beat,.18);
      gain.setTargetAtTime(volume,t+2*count*beat,.6);
    }
    for(let i=0;i<count;i++)syllable(megaphone,t+i*beat,i===count-1?.42:.24,base*[1.12,1.25,1.2,1][i+4-count],.11,.12);
    for(let k=0;k<7;k++) {
      const hz=(k%3===2?random(255,320):random(125,205)),late=random(0,.07),side=random(-.8,.8);
      for(let i=0;i<count;i++)syllable(mouths,t+(count+i)*beat+late,i===count-1?.46:.25,hz*[1.05,1.16,1.12,.96][i+4-count],.05,side);
    }
    for(let i=0;i<count;i++)for(let k=0;k<4;k++)clap(t+(count+i)*beat+random(0,.05),.13,random(-.8,.8));
    if(Math.random()<.4) {
      const start=t+random(.2,2),side=random(-.9,.9);
      note(buses.crowd,'sine',start,.55,[2350,2900,2500,3050],.022,side);
    }
    // Loose shouts between the calls.
    for(let k=0;k<3;k++)syllable(mouths,t+2*count*beat+random(.1,.7),random(.25,.55),random(170,340),.045,random(-.9,.9));
    return 2*count*beat+random(.55,1.1);
  }
  function passing(t,isBike,mix) {
    const bus=isBike ? buses.moto : buses.car;
    const rpm=(isBike ? random(54,82) : random(35,53))*(1.35-.62*mix.jam);
    const sweep=(Math.random()<.5 ? -1 : 1)*(.78-.58*mix.jam);
    const length=random(2.2,3.6)+mix.jam;
    const pitch=isBike ? [1,1.34,1.53,1.19,1.32,1.12,.86] : [1,1.15,1.21,1.09,.94,.83];
    const side=mix.side*.6;
    note(bus,isBike?bike:engine,t,length,pitch.map(v=>v*rpm),isBike ? .072 : .1,side-sweep,side+sweep,.43);
    // Slightly detuned exhaust pulsation breaks up a steady oscillator tone.
    note(bus,engine,t,length,pitch.map(v=>v*rpm*.508),.047,side-sweep,side+sweep,.39);
  }
  function honk(t,mix) {
    const side=mix.side+random(-.45,.45), base=random(370,455);
    const duration=random(.12,.28);
    const repeat=Math.random()<.32 ? 2 : 1;
    for(let i=0;i<repeat;i++) for(const hz of [base,base*1.225]) {
      note(buses.horn,horn,t+i*(duration+.1),duration,[hz*.966,hz,hz*.994],.033,side);
    }
  }
  function chirps(t) {
    const base=random(1450,2750), side=random(-.86,.86);
    const song=Math.random()<.5 ? [1,1.35,1.2,.87] : [.8,1,1.55,1.37];
    const count=Math.floor(random(2,6));
    for(let i=0;i<count;i++) {
      const hz=base*random(.89,1.09);
      note(buses.bird,'sine',t+i*.21,random(.085,.19),song.map(p=>hz*p),random(.014,.028),side);
    }
  }
  function animals(t) {
    const side=random(-.95,.95), hz=random(3700,4900);
    for(let i=0;i<8;i++) {
      note(buses.night,'sine',t+i*.042+(i>3 ? .19 : 0),.032,[hz,hz*1.04,hz],.013,side);
    }
    if(Math.random()<.28) {
      const base=random(195,290);
      for(let i=0;i<2;i++) note(buses.night,frog,t+i*.32,.21,[base,base*1.22,base*.8],.035,-side);
    }
  }
  function update(mix,settings) {
    const t=ctx.currentTime;
    for (const key of channels) {
      const level=settings[key] ? mix[key] : 0;
      buses[key].gain.setTargetAtTime(level,t,level ? .18 : .025);
      if (!level || t<next[key]) continue;
      let delay;
      switch(key) {
        case 'siren':
          note(buses.siren,'sine',t,1.25,[590,1120,590],.065,mix.side);
          delay=1.12;
          break;
        case 'crowd': delay=chant(t+.03); break;
        case 'car': passing(t,false,mix); delay=random(3.2,6); break;
        case 'moto': passing(t,true,mix); delay=random(2.6,5.4); break;
        case 'horn':
          honk(t,mix);
          delay=random(7,18)*(1-.7*mix.jam);
          break;
        case 'bird': chirps(t); delay=random(2.6,6.5); break;
        case 'night': animals(t); delay=random(.9,2.2); break;
        case 'rain':
          // The rain is a constant layer; thunder comes with the lightning.
          continue;
      }
      next[key]=t+delay;
    }
  }
  // A distant shell: a low thump and the crackle that follows it.
  let quiet=0;
  function boom(size){
    const t=ctx.currentTime+.02;
    if(t<quiet)return;
    quiet=t+.13;
    const side=random(-.7,.7);
    const hit=(type,hz,volume,start,length)=>{
      const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain(),stereo=ctx.createStereoPanner();
      source.buffer=noise;
      filter.type=type;
      filter.frequency.setValueAtTime(hz,start);
      filter.frequency.exponentialRampToValueAtTime(hz*.45,start+length);
      gain.gain.setValueAtTime(volume,start);
      gain.gain.exponentialRampToValueAtTime(.0008,start+length);
      stereo.pan.value=side;
      source.connect(filter).connect(gain).connect(stereo).connect(buses.fireworks);
      source.start(start,random(0,1.5));
      source.stop(start+length);
    };
    hit('lowpass',random(130,210),.55*Math.min(1.2,size),t,.85);
    if(Math.random()<.45)for(let i=0;i<9;i++)hit('highpass',random(2600,4200),.035,t+.35+i*.06+random(0,.04),.05);
  }
  // One stroke on a bedug or lion drum: a skin that drops in pitch, and the stick on it.
  function drum(level,cymbals){
    const t=ctx.currentTime+.02;
    if(cymbals){
      const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
      source.buffer=noise;filter.type='highpass';filter.frequency.value=5200;
      gain.gain.setValueAtTime(.09*level,t);
      gain.gain.exponentialRampToValueAtTime(.0008,t+.26);
      source.connect(filter).connect(gain).connect(buses.fireworks);
      source.start(t,random(0,3));source.stop(t+.27);
    }
    note(buses.fireworks,'sine',t,.62,[118,74,58],.5*level,0,0,.012);
    note(buses.fireworks,'sine',t,.09,[410,190],.12*level,0,0,.02);
  }
  // A bronze bell: partials that are not quite harmonic and fade one by one.
  // The large one tolls at 0 hertz, the small ones carry a tune.
  function bell(hz,level){
    const t=ctx.currentTime+.02,big=!hz,base=hz||196;
    const partials=big?[[.5,.5,4.2],[1,1,3.4],[1.19,.55,2.6],[1.5,.4,2],[2,.5,1.6],[2.74,.22,.9]]:[[1,1,2.1],[2.01,.34,1.2],[3.02,.13,.6],[4.2,.07,.35]];
    for(const [ratio,volume,length] of partials){
      const osc=ctx.createOscillator(),gain=ctx.createGain();
      osc.frequency.value=base*ratio;
      gain.gain.setValueAtTime(0,t);
      gain.gain.linearRampToValueAtTime(volume*level*(big?.13:.075),t+.006);
      gain.gain.exponentialRampToValueAtTime(.0002,t+length);
      osc.connect(gain).connect(buses.fireworks);
      osc.start(t);osc.stop(t+length);
    }
  }
  // A power cut: the fuse that blows, a small generator, and the cheers of the
  // neighbours when the light is back.
  const neighbours=throat([[640,2.6,1],[1120,4,.7],[2500,5,.25]],buses.fireworks);
  function power(cue,near){
    const level=near*2.2;
    const t=ctx.currentTime+.02,bus=buses.fireworks;
    if(cue==='run'){
      for(const [hz,side] of [[49,-.3],[61,.4]])note(bus,bike,t,1.95,[hz,hz*1.02,hz*.99,hz],.045*level,side,side,.1);
    }else if(cue==='off'){
      quiet=0;boom(near);
      note(bus,engine,t+.05,1.5,[100,96,58,30],.11*level,0,0,.03);
    }else{
      for(let i=0;i<16;i++){
        const hz=i%3?random(230,360):random(130,190),start=t+random(0,.45),side=random(-.8,.8);
        note(neighbours,voice,start,random(.7,1.3),[hz*.9,hz*1.25,hz*1.3,hz],.075*level,side,side,.18);
      }
      for(let i=0;i<26;i++)clap(t+.5+random(0,2.2),.09*level,random(-.8,.8),bus);
    }
  }
  // Thunder: a crack when the bolt is close, and rolls that die away.
  function thunder(level){
    const t=ctx.currentTime+.02,near=Math.max(0,level-.6)*2.5;
    rumble.cancelScheduledValues(t);
    for(let i=0,at=t;i<4;i++){
      rumble.setTargetAtTime(level*[1.1,.6,.8,.35][i]*random(.8,1.1),at,.07+.03*i);
      rumble.setTargetAtTime(level*.12,at+.2,.28);
      at+=random(.45,.8);
      if(i===3)rumble.setTargetAtTime(0,at,.7);
    }
    if(!near)return;
    const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
    source.buffer=noise;filter.type='bandpass';filter.Q.value=.6;
    filter.frequency.setValueAtTime(2400,t);filter.frequency.exponentialRampToValueAtTime(260,t+.7);
    gain.gain.setValueAtTime(.32*near,t);gain.gain.exponentialRampToValueAtTime(.0008,t+.8);
    source.connect(filter).connect(gain).connect(buses.rain);
    source.start(t,random(0,3));source.stop(t+.81);
  }
  // The port: the horn of a ship, the alarm of a crane and a box that lands.
  function port(cue,near){
    const level=near*2;
    const t=ctx.currentTime+.02,bus=buses.fireworks;
    if(cue==='horn'){
      for(const [hz,volume] of [[82,.15],[123,.09],[164,.05]])note(bus,horn,t,3.1,[hz*.97,hz,hz,hz*.96],volume*level,-.2,.2,.16);
    }else if(cue==='beep'){
      for(let i=0;i<5;i++)note(bus,'sine',t+i*.42,.17,[1180,1180],.04*level,.3,.3,.02);
    }else{
      const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
      source.buffer=noise;filter.type='lowpass';filter.frequency.value=420;
      gain.gain.setValueAtTime(.5*level,t);gain.gain.exponentialRampToValueAtTime(.0008,t+.4);
      source.connect(filter).connect(gain).connect(bus);source.start(t,random(0,3));source.stop(t+.41);
      for(const [hz,volume] of [[212,.07],[337,.05],[541,.03]])note(bus,'sine',t,.55,[hz,hz*.985],volume*level,0,0,.008);
    }
  }
  function effect(kind){
    const t=ctx.currentTime+.03;
    const chord=(base,start,length,volume=.05)=>{
      for(const hz of [base,base*1.225])note(direct,horn,t+start,length,[hz*.966,hz,hz*.994],volume,0);
    };
    if(kind==='car'){chord(415,0,.13);chord(415,.21,.24);}
    else if(kind==='moto'){chord(560,0,.09,.035);chord(560,.15,.12,.035);}
    else if(kind==='bus')chord(225,0,.62,.07);
    else if(kind==='train'){chord(311,0,.45,.07);chord(311,.55,.9,.07);}
    else if(kind==='siren')note(direct,'sine',t,1.5,[590,1120,590,1120,590],.07,0);
    else if(kind==='win')[660,880,1320].forEach((hz,i)=>note(direct,'sine',t+i*.11,.3,[hz,hz],.06,0,0,.04));
    else if(kind==='lose')[330,247].forEach((hz,i)=>note(direct,'sine',t+i*.17,.3,[hz,hz*.97],.06,0,0,.06));
    else if(kind==='bell')for(let i=0;i<6;i++)note(direct,'sine',t+i*.09+(i>2?.16:0),.16,[2350,2330],.045,0,0,.03);
    else if(kind==='birds')for(let i=0;i<9;i++){
      const hz=random(1900,3300);
      note(direct,'sine',t+i*.075+random(0,.05),random(.07,.13),[hz,hz*1.35,hz*.9],.03,random(-.6,.6));
    }
  }
  const play=(voice,near)=>voice({ctx,bus:buses.fireworks,noise,horn,note,random},near);
  return {update,effect,boom,drum,bell,power,port,play,thunder,output:master,volume:value=>master.gain.setTargetAtTime(value,ctx.currentTime,.02)};
}

export function setupCityAudio(icon) {
  const master=document.getElementById('masterSound'), toggle=document.getElementById('sound');
  const volume=document.getElementById('volume'), value=document.getElementById('volumeValue');
  const buttons=document.querySelectorAll('[data-audio]');
  const key='diorama.audio';
  let saved;
  try { saved=JSON.parse(localStorage.getItem(key)); } catch { /* Storage may be disabled. */ }
  const settings={master:saved?.master!==false};
  if (Number.isFinite(saved?.volume)) volume.value=saved.volume;
  for (const name of channels) settings[name]=saved?.[name]!==false;

  let ctx, mixer, suspendTimer, nextSample=0, heard=-1, heardAt=0;
  const roads={};
  const audible=()=>settings.master && settings.volume>0 && channels.some(name=>settings[name]);
  function sync() {
    if (!ctx) return;
    clearTimeout(suspendTimer);
    const playing=audible() && !document.hidden;
    // An iPhone in silent mode mutes web pages, unless the page says that it
    // plays sound on purpose. Give the session back when the sound is off.
    if (navigator.audioSession) navigator.audioSession.type=playing ? 'playback' : 'auto';
    mixer.volume(playing ? settings.volume/100 : 0);
    if (playing) {
      if (ctx.state!=='running') ctx.resume().catch(()=>{});
    } else {
      suspendTimer=setTimeout(()=>ctx.suspend().catch(()=>{}),120);
    }
    nextSample=0;
  }
  function unlock() {
    if (!audible() || document.hidden || !window.AudioContext) return;
    if (!ctx) {
      ctx=new AudioContext();
      mixer=createCityMixer(ctx);
      ctx.addEventListener('statechange',()=>{
        if (ctx.state==='interrupted' && audible() && !document.hidden) sync();
      });
      sync();
    // iOS uses 'interrupted' after a call, a lock or a visit to another app.
    } else if (ctx.state!=='running') sync();
    // It can also say 'running' while its clock stands still.
    else if (ctx.currentTime===heard && performance.now()-heardAt>500) ctx.suspend().then(sync,()=>{});
    heard=ctx.currentTime; heardAt=performance.now();
  }
  function refresh(save=true) {
    settings.volume=volume.valueAsNumber;
    value.value=settings.volume+'%';
    master.classList.toggle('on',settings.master);
    icon(master,settings.master?'sound':'mute');
    icon(toggle,audible()?'sound':'mute');
    for (const button of buttons) button.classList.toggle('on',settings[button.dataset.audio]);
    if (save) {
      try { localStorage.setItem(key,JSON.stringify(settings)); } catch { /* In-memory settings still work. */ }
    }
    sync();
  }
  master.onclick=()=>{settings.master=!settings.master;refresh();};
  for (const button of buttons) button.onclick=()=>{
    const name=button.dataset.audio;
    settings[name]=!settings[name];
    refresh();
  };
  volume.oninput=()=>{refresh();unlock();};
  refresh(false);
  // A touch on the map does not always become a click.
  for (const type of ['click','touchend','keydown']) document.addEventListener(type,unlock,{passive:true});
  document.addEventListener('visibilitychange',sync);
  return {
    sample() {
      if (!ctx || ctx.state!=='running' || ctx.currentTime<nextSample || !audible() || document.hidden) return;
      nextSample=ctx.currentTime+.12;
      return roads;
    },
    // A copy of the city sound for a video, or null when it is off.
    record() {
      if (!ctx || ctx.state!=='running' || !audible()) return null;
      const out=ctx.createMediaStreamDestination();
      mixer.output.connect(out);
      return {track:out.stream.getAudioTracks()[0],stop:()=>mixer.output.disconnect(out)};
    },
    effect(kind) {
      const channel=({birds:'bird',car:'horn',bus:'horn',moto:'horn',siren:'siren'})[kind];
      if(channel&&!settings[channel])return;
      unlock();
      if(ctx&&audible())mixer.effect(kind);
    },
    // Never starts the sound by itself: browsers only allow that after a tap.
    boom(size) {
      if(ctx&&ctx.state==='running'&&settings.fireworks&&audible()&&!document.hidden)mixer.boom(size);
    },
    drum(level,cymbals) {
      if(level&&ctx&&ctx.state==='running'&&settings.fireworks&&audible()&&!document.hidden)mixer.drum(level,cymbals);
    },
    bell(hz,level) {
      if(level&&ctx&&ctx.state==='running'&&settings.fireworks&&audible()&&!document.hidden)mixer.bell(hz,level);
    },
    power(cue,level) {
      if(level&&ctx&&ctx.state==='running'&&settings.fireworks&&audible()&&!document.hidden)mixer.power(cue,level);
    },
    thunder(level) {
      if(ctx&&ctx.state==='running'&&settings.rain&&audible()&&!document.hidden)mixer.thunder(level);
    },
    // Sounds that a scene brings along, see `sounds` in its file.
    play(voice,level) {
      if(level&&ctx&&ctx.state==='running'&&settings.fireworks&&audible()&&!document.hidden)mixer.play(voice,level);
    },
    port(cue,level) {
      if(level&&ctx&&ctx.state==='running'&&settings.fireworks&&audible()&&!document.hidden)mixer.port(cue,level);
    },
    update(traffic,weather,hour,height,drops) {
      mixer.update(soundMix(traffic,weather,hour,height,drops),settings);
    }
  };
}
