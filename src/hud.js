import * as THREE from 'three';

const $ = id => document.getElementById(id);
const icons = {
  down:'M6 9l6 6 6-6', play:'M7 4l12 8-12 8z', pause:'M7 5h3v14H7zM14 5h3v14h-3z',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
  auto:'M5 13a4 4 0 1 1 7-5M3 5l1 1m4-5v2M1 10h2m11-6-1 1M7 20a4 4 0 0 1 0-8 5 5 0 0 1 10 1 3.5 3.5 0 0 1 0 7z',
  rain:'M6 15a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7H6M7 18l-1 3m6-3-1 3m6-3-1 3',
  storm:'M8 15H6a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7h-2m-3-4-4 6h5l-3 5',
  cube:'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10',
  spark:'M12 2q0 10 10 10-10 0-10 10 0-10-10-10Q12 12 12 2zM19 2v5m-2.5-2.5h5',
  left:'M3 5v6h6M3 11a9 9 0 1 1 3 8', right:'M21 5v6h-6m6 0a9 9 0 1 0-3 8',
  plus:'M4 12h16M12 4v16', minus:'M4 12h16',
  layers:'M12 3l10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
  tag:'M3 3h9l10 10-9 9L3 12zM7 7h1v1H7z',
  pointer:'M3 3l18 8-8 2-2 8z',
  wind:'M2 8h12a3 3 0 1 0-3-3M2 12h17a2.5 2.5 0 1 0-2-4M2 16h12a3 3 0 1 1-3 3',
  sound:'M3 9h4l6-5v16l-6-5H3zM16 8q4 4 0 8M19 5q6 7 0 14'
};
function icon(button, name) {
  button.querySelector('svg')?.remove();
  const fill = ['play','pause'].includes(name) ? 'currentColor' : 'none';
  button.insertAdjacentHTML('afterbegin', '<svg aria-hidden="true" viewBox="0 0 24 24"><path fill="'+fill+'" d="'+icons[name]+'"/></svg>');
  if (!button.textContent.trim()) button.setAttribute('aria-label', button.title);
}

export function setupPanel(state) {
  document.querySelectorAll('[data-icon]').forEach(b => icon(b, b.dataset.icon));
  function options(open) {
    $('options').hidden = !open;
    $('layers').classList.toggle('on', open);
    $('layers').setAttribute('aria-expanded', open);
  }
  $('layers').onclick = () => options($('options').hidden);
  $('closeOptions').onclick = () => options(false);
  $('c').addEventListener('pointerdown', () => options(false));
  for (const id of ['home','hi','overview']) $(id).addEventListener('click', () => options(false));
  $('collapse').onclick = () => {
    options(false);
    $('collapse').setAttribute('aria-expanded', !$('ui').classList.toggle('min'));
  };
  function group(id, select) {
    $(id).onclick = e => {
      const btn = e.target.closest('button');
      if (!btn) return;
      for (const b of $(id).children) b.classList.toggle('on', b === btn);
      select(btn.dataset);
    };
  }
  function clock(mode) {
    state.clock = mode;
    $('live').classList.toggle('on', mode === 'live');
    $('play').title = mode === 'paused' ? 'Jalankan waktu' : 'Jeda waktu';
    icon($('play'), mode === 'paused' ? 'play' : 'pause');
  }
  $('play').onclick = () => clock(state.clock === 'paused' ? 'play' : 'paused');
  $('live').onclick = () => clock(state.clock === 'live' ? 'paused' : 'live');
  $('time').addEventListener('input', () => clock('paused'));
  group('speeds', ({speed}) => { state.speed = +speed; clock('play'); });
  group('weather', ({mode}) => { state.weather = mode; });
  group('days', ({mode}) => { state.day = mode; });
  for (const id of ['wind','pointer','ortho','sound']) {
    $(id).onclick = () => { state[id] = $(id).classList.toggle('on'); };
  }

  // Aktifkan derau suasana setelah interaksi pertama.
  let audio, gain, filter, previous;
  function start() {
    if (!state.sound || !window.AudioContext) return;
    audio = new AudioContext();
    const noise = audio.createBuffer(1, audio.sampleRate * 4, audio.sampleRate);
    const samples = noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    const src = audio.createBufferSource();
    src.buffer = noise; src.loop = true;
    filter = audio.createBiquadFilter();
    gain = audio.createGain(); gain.gain.value = 0;
    src.connect(filter).connect(gain).connect(audio.destination);
    src.start();
    document.removeEventListener('click', start);
  }
  document.addEventListener('click', start);
  return weather => {
    if (!audio || previous === weather + state.sound) return;
    previous = weather + state.sound;
    const wet = weather === 'rain' || weather === 'storm';
    filter.frequency.setTargetAtTime(wet ? 3800 : 300, audio.currentTime, .3);
    gain.gain.setTargetAtTime(state.sound ? (weather === 'storm' ? .076 : .034) : 0, audio.currentTime, .12);
  };
}

export function navigation(data, labels, controls, state, coordinates, go) {
  const map = $('map'), base = document.createElement('canvas');
  const W = base.width = map.width, H = base.height = map.height;
  const ctx = base.getContext('2d'), out = map.getContext('2d');
  let scale, cx, cz;
  let islands = null;
  function transform(c) {
    c.setTransform(scale, 0, 0, -scale, W / 2 - cx * scale, H / 2 - cz * scale);
  }
  function redraw(north) {
    islands = north;
    scale = north ? H / 106000 : W / 34800;
    cx = north ? -22300 : -640;
    cz = north ? -59400 : 4900;
    ctx.resetTransform();
    ctx.fillStyle = '#1d2d33';
    ctx.fillRect(0,0,W,H);
    transform(ctx);
    for (const poly of data.land) {
      ctx.beginPath();
      for (let i = 0; i < poly.length; i += 2) ctx.lineTo(poly[i], poly[i + 1]);
      ctx.closePath(); ctx.fillStyle = '#3d4c38'; ctx.fill();
      ctx.strokeStyle = '#acbf8d'; ctx.lineWidth = (north ? 5 : 1) / scale; ctx.stroke();
    }
    if (!north) for (const r of data.roads) {
      if (r.cls > 4) continue;
      ctx.beginPath();
      for (let i = 0; i < r.pts.length; i += 2) ctx.lineTo(r.pts[i], r.pts[i + 1]);
      ctx.strokeStyle = r.cls < 3 ? '#dbd3af' : '#a7a58b';
      ctx.lineWidth = r.cls < 3 ? 130 : 54; ctx.stroke();
    }
  }
  map.onclick = e => go(new THREE.Vector3((e.offsetX / map.clientWidth - .5) * W / scale + cx, 0,
    (e.offsetY / map.clientHeight - .5) * H / scale + cz));
  const cursor = new THREE.Vector2(), ray = new THREE.Raycaster(), hit = new THREE.Vector3();
  const plane = new THREE.Plane(new THREE.Vector3(0,1,0), 0);
  $('c').addEventListener('pointermove', e => cursor.set(2 * e.clientX / innerWidth - 1, 1 - 2 * e.clientY / innerHeight));
  let last = '';
  return (camera, height) => {
    const {x,z} = controls.target, angle = controls.getAzimuthalAngle(), polar = controls.getPolarAngle();
    const key = [x,z,angle,polar,height,innerWidth,innerHeight,state.pointer,state.pointer && cursor.x,state.pointer && cursor.y].join();
    if (key === last) return;
    last = key;
    const width = height * innerWidth / innerHeight, depth = height / Math.max(.1, Math.cos(polar));
    if (islands !== (z < -12000)) redraw(z < -12000);
    out.resetTransform(); out.clearRect(0,0,W,H); out.drawImage(base,0,0);
    transform(out); out.translate(x,-z); out.rotate(angle);
    out.fillStyle = '#deff5744'; out.strokeStyle = '#deff57'; out.lineWidth = 6 / scale;
    out.fillRect(-width/2,-depth/2,width,depth); out.strokeRect(-width/2,-depth/2,width,depth);
    $('needle').style.transform = 'rotate('+angle+'rad)';
    const unit = height * 105 / innerHeight;
    const meters = [5,10,20,50,100,200,500,1000,2000,5000,10000].find(n => n >= unit * .66) || 10000;
    $('bar').style.width = meters * innerHeight / height + 'px';
    $('metres').textContent = meters >= 1000 ? meters/1000+' km' : meters+' m';
    ray.setFromCamera(cursor, camera);
    const p = state.pointer && ray.ray.intersectPlane(plane, hit) || controls.target;
    $('coords').textContent = coordinates(p);
    let name = islands ? 'Kepulauan Seribu' : 'DKI Jakarta', best = 1500;
    for (const [label, point] of labels) {
      const d = Math.hypot(point.x - x, point.z - z);
      if (d < best) { best = d; name = label; }
    }
    $('area').textContent = height > 5200 ? (islands && height < 110000 ? 'Kepulauan Seribu' : 'DKI Jakarta') :
      Math.hypot(x+561,z+1002) < 240 ? 'Gambir  ›  Medan Merdeka' :
      Math.hypot(x+4975,z+440)<1300 ? 'Barat  ›  Tanjung Duren' :
      name === 'Bundaran HI' ? 'Thamrin  ›  Bundaran HI' : name;
  };
}
