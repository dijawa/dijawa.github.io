import * as THREE from 'three';

// Satu draw call per titik. Bentuk sederhana cukup untuk skala diorama.
function buildEvent(kind) {
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(), new THREE.MeshLambertMaterial(), 180);
  const matrix = new THREE.Matrix4();
  const shirts = [0x21b9aa, 0xffbd53, 0xffffff, 0xfd8069, 0x6475bd];
  let count = 0;
  function part(x,y,z,w,h,d,color) {
    mesh.setMatrixAt(count, matrix.makeScale(w,h,d).setPosition(x,y,z));
    mesh.setColorAt(count++, new THREE.Color(color));
  }
  const ceremony = kind === 'ceremony';
  const jitter = ceremony ? 0 : .35;
  for (let i = 0; i < 36; i++) {
    const x = (i % 6 - 2.5) * 1.6 + jitter * Math.sin(i);
    const z = (Math.floor(i / 6) - 2.5) * 1.6 + jitter * Math.cos(i);
    part(x,.45,z,.44,.8,.32,0x26364d);
    part(x,1.2,z,.58,.76,.38,ceremony ? 0xffffff : shirts[i % shirts.length]);
    part(x,1.74,z,.34,.36,.34,0xbf835d);
    if (kind === 'demo' && i % 7 === 0) {
      part(x+.34,1.86,z,.06,1.55,.06,0x694634);
      part(x+.34,2.62,z,1.1,.65,.08,shirts[i % 2 + 1]);
    }
  }
  if (ceremony) {
    part(0,5,-7,.16,10,.16,0xc5cbd0);
    part(1.6,9.4,-7,3.2,1,.1,0xe31c28);
    part(1.6,8.4,-7,3.2,1,.1,0xffffff);
  } else if (kind === 'birthday') {
    part(0,.5,-8,13,1,5,0x453066);
    part(0,3,-10,12,5,.3,0xbe2360);
    part(0,6,-8,14,.5,6,0x158c82);
    for (const x of [-6,6]) part(x,3,-6,.3,6,.3,0xffc737);
    // Lis segitiga bergaya gigi balang di tepi panggung.
    for (let x = -6; x <= 6; x++) {
      part(x,5.6,-5,.7,.7,.2,0xffcf30);
      mesh.setMatrixAt(count - 1, matrix.makeRotationZ(Math.PI / 4)
        .scale(new THREE.Vector3(.7,.7,.2)).setPosition(x,5.6,-5));
    }
  } else if (kind === 'food') {
    for (const z of [-7,7]) for (const x of [-5,0,5]) {
      part(x,.65,z,3.8,1.3,2.4,0xbf6831);
      for (const dx of [-1.7,1.7]) part(x+dx,2,z,.14,2,.14,0x714328);
      for (let j = -2; j <= 2; j++) {
        part(x+j*.84,3,z,.84,.4,3,j % 2 ? 0xffffff : 0xed6924);
      }
    }
  }
  mesh.count = count;
  return mesh;
}

export function setupEvents(scene, at, flyTo) {
  const sites = [
    ['demo', 'Monas', at(106.82716, -6.17595), '#833e91'],
    ['demo', 'Bundaran HI', at(106.82238, -6.19428), '#833e91'],
    ['demo', 'DPR/MPR', at(106.80000, -6.21000), '#833e91'],
    ['ceremony', 'Upacara 17 Agustus', at(106.82716, -6.17480), '#ac2635', 'Monas'],
    ['birthday', 'HUT Jakarta', at(106.8352, -6.1701), '#006862', 'Lapangan Banteng'],
    ['food', 'Festival Kuliner Betawi', at(106.82776, -6.17539), '#954207', 'Monas']
  ];
  const active = new Set();
  let revision = 0;
  const screen = new THREE.Vector3();
  const placed = [];
  for (const [kind, name, point, color, location] of sites) {
    const row = document.createElement('div');
    const toggle = document.createElement('button');
    toggle.className = 'switch';
    toggle.textContent = name;
    if (location) {
      const subtitle = document.createElement('small');
      subtitle.textContent = location;
      toggle.append(subtitle);
    }
    const focus = document.createElement('button');
    focus.textContent = 'Lihat';
    focus.setAttribute('aria-label', 'Lihat ' + name);
    focus.onclick = () => {
      document.getElementById('layers').click();
      flyTo(point, 100);
    };
    row.append(toggle, focus);
    document.getElementById(kind === 'demo' ? 'demoSites' : 'otherSites').append(row);

    const marker = document.createElement('span');
    marker.className = 'demo-pin';
    marker.style.background = color;
    marker.textContent = (kind === 'demo' ? 'Demo fiktif' : 'Simulasi') + ' · ' + name;
    let group;
    const site = { point, marker, color };
    toggle.onclick = () => {
      revision++;
      if (toggle.classList.toggle('on')) {
        group ??= buildEvent(kind);
        group.position.copy(point);
        scene.add(group);
        active.add(site);
        marker.hidden = true;
        document.body.append(marker);
      } else {
        scene.remove(group);
        active.delete(site);
        marker.remove();
      }
    };
  }
  return {
    active,
    get revision() { return revision; },
    update(camera) {
      placed.length = 0;
      for (const site of active) {
        const {point, marker} = site;
        screen.copy(point).setY(13).project(camera);
        marker.hidden = Math.max(Math.abs(screen.x), Math.abs(screen.y), Math.abs(screen.z)) > 1;
        if (marker.hidden) continue;
        const x = (1 + screen.x) * innerWidth / 2;
        const y = (1 - screen.y) * innerHeight / 2;
        // Geser label yang berimpit, tetapi pertahankan garis ke titik asal.
        site.half ??= marker.offsetWidth / 2;
        site.x = THREE.MathUtils.clamp(x, site.half + 4, innerWidth - site.half - 4);
        site.y = y < 50 ? y + 14 : y - 14;
        const direction = y < 240 ? 1 : -1;
        while (placed.some(p => Math.abs(p.x - site.x) < p.half + site.half + 4 &&
          Math.abs(p.y - site.y) < 34)) site.y += 34 * direction;
        placed.push(site);
        marker.style.left = site.x + 'px';
        marker.style.top = site.y + 'px';
        marker.style.setProperty('--anchor', (x - site.x) + 'px');
        marker.style.setProperty('--line', Math.abs(y - site.y) + 'px');
        marker.classList.toggle('below', site.y > y);
      }
    }
  };
}
