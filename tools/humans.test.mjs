import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import * as human from '../src/models/human-rig-bat.js';

test('both human meshes keep articulated limbs and shoes on the ground in bind pose', () => {
  const near = human.createHumanGeometry();
  const far = human.createMesoHumanGeometry();
  assert(far.index.count < near.index.count / 2);
  for (const mesh of [near, far]) {
    const {position, aSkinIdx, aSkinWgt} = mesh.attributes;
    const joints = new Set();
    const soles = new Set();
    for (let i = 0; i < position.count; i++) {
      const a = aSkinIdx.getX(i), b = aSkinIdx.getY(i);
      assert(Math.abs(aSkinWgt.getX(i) + aSkinWgt.getY(i) - 1) < 1e-6);
      if (a !== b && aSkinWgt.getY(i) > 0) joints.add(a + '-' + b);
      if (position.getY(i) === 0) soles.add(a);
    }
    for (const side of ['L', 'R']) {
      const bone = name => human['BONE_' + name + '_' + side];
      for (const [a, b] of [['FOREARM', 'UPPER_ARM'], ['FOREARM', 'HAND'],
        ['SHIN', 'THIGH'], ['SHIN', 'FOOT'], ['FOOT', 'TOE']]) {
        assert(joints.has(bone(a) + '-' + bone(b)), side + ' ' + a + ' to ' + b);
      }
      assert(soles.has(bone('FOOT')));
    }
  }
});

test('uniforms use the profile palette in linear color space', () => {
  for (const profile of [human.PROFILE_STUDENT, human.PROFILE_OJOL, human.PROFILE_SATPAM]) {
    const person = human.generateContinuousHumanTraits(93, 0, profile);
    const palette = human.JAKARTA_PROFILES[profile].colors;
    const expected = new THREE.Color(palette[person.seed24 % palette.length]);
    assert.deepEqual(person.rgb, expected.toArray());
  }
});
