import * as THREE from 'three';

import woodMap from '../assets/wood.png';
import woodNormalMap from '../assets/wood-normal.png';
import woodRoughnessMap from '../assets/wood-roughness.png';

import concreteMap from '../assets/concrete.png';
import concreteNormalMap from '../assets/concrete-normal.png';
import concreteRoughnessMap from '../assets/concrete-roughness.png';

import brickMap from '../assets/brick.png';
import brickNormalMap from '../assets/brick-normal.png';
import brickRoughnessMap from '../assets/brick-roughness.png';

export const TEXTURE_OPTIONS = [
  { id: 'none', label: 'None (Solid Color)' },
  { id: 'wood', label: 'Wood' },
  { id: 'concrete', label: 'Concrete' },
  { id: 'brick', label: 'Brick' },
];

export const TEXTURE_ASSETS = {
  wood: {
    map: woodMap,
    normalMap: woodNormalMap,
    roughnessMap: woodRoughnessMap,
    tileSize: 1,
  },
  concrete: {
    map: concreteMap,
    normalMap: concreteNormalMap,
    roughnessMap: concreteRoughnessMap,
    tileSize: 1,
  },
  brick: {
    map: brickMap,
    normalMap: brickNormalMap,
    roughnessMap: brickRoughnessMap,
    tileSize: 1,
  },
};

export function cloneConfiguredTexture(source, repeatX, repeatY, isColor) {
  const tex = source.clone();
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.repeat.set(Math.max(repeatX, 0.01), Math.max(repeatY, 0.01));
  tex.needsUpdate = true;
  return tex;
}
