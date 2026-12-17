// Copyright (c) 2026 0xNihilist, MIT. See THIRD_PARTY_NOTICES.txt.
import * as THREE from 'three';
export function colorize(g, fn) {
    if (g.attributes.uv) g.deleteAttribute('uv');
    const p = g.attributes.position, c = new Float32Array(p.count * 3), cc = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const col = fn(p.getX(i), p.getY(i), p.getZ(i), i);
      cc.setRGB(col[0], col[1], col[2], THREE.SRGBColorSpace);
      c[i * 3] = cc.r; c[i * 3 + 1] = cc.g; c[i * 3 + 2] = cc.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    return g;
  }

export function fillAttr(g, name, size, value) {
  const data = new Float32Array(g.attributes.position.count * size);
  for(let i=0; i<data.length; i+=size) data.set(value,i);
  g.setAttribute(name, new THREE.BufferAttribute(data,size));
}
