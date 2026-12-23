import { useState, useMemo, useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { TEXTURE_ASSETS, cloneConfiguredTexture } from '../utils/textures.js';

function TexturedBoxMaterials({ textureId, size, scale }) {
  const asset = TEXTURE_ASSETS[textureId];
  const baseTextures = useTexture({
    map: asset.map,
    normalMap: asset.normalMap,
    roughnessMap: asset.roughnessMap,
  });

  const faceTextures = useMemo(() => {
    const w = Math.abs((size.width || 1) * (scale[0] || 1));
    const h = Math.abs((size.height || 1) * (scale[1] || 1));
    const d = Math.abs((size.depth || 1) * (scale[2] || 1));
    const tile = asset.tileSize || 1;

    // Three.js BoxGeometry material order: +X, -X, +Y, -Y, +Z, -Z
    const repeats = [
      [d / tile, h / tile], // +X (right)
      [d / tile, h / tile], // -X (left)
      [w / tile, d / tile], // +Y (top)
      [w / tile, d / tile], // -Y (bottom)
      [w / tile, h / tile], // +Z (front)
      [w / tile, h / tile], // -Z (back)
    ];

    return repeats.map(([rx, ry]) => ({
      map: cloneConfiguredTexture(baseTextures.map, rx, ry, true),
      normalMap: cloneConfiguredTexture(baseTextures.normalMap, rx, ry, false),
      roughnessMap: cloneConfiguredTexture(baseTextures.roughnessMap, rx, ry, false),
    }));
  }, [baseTextures, asset.tileSize, size.width, size.height, size.depth, scale]);

  useEffect(() => {
    return () => {
      faceTextures.forEach((ft) => {
        ft.map.dispose();
        ft.normalMap.dispose();
        ft.roughnessMap.dispose();
      });
    };
  }, [faceTextures]);

  return faceTextures.map((ft, index) => (
    <meshStandardMaterial
      key={index}
      attach={`material-${index}`}
      color={0xffffff}
      emissive={0x2563eb}
      emissiveIntensity={0}
      map={ft.map}
      normalMap={ft.normalMap}
      roughnessMap={ft.roughnessMap}
      roughness={1}
      metalness={0.05}
    />
  ));
}

function Box({ 
  size = { width: 1, height: 1, depth: 1 }, 
  position = [0, 0, 0], 
  rotation = { pitch: 0, roll: 0, yaw: 0 },
  scale = [1, 1, 1],
  color = 0x0f3460,
  texture = 'none',
  visible = true,
  locked = false,
  selected = false,
  onSelect
}) {
  const [hovered, setHovered] = useState(false);
  const meshRef = useRef(null);
  const flashRef = useRef(0);
  const prevSelectedRef = useRef(false);

  // Trigger a single blue highlight blink when transitioning to selected
  useEffect(() => {
    if (selected && !prevSelectedRef.current) {
      flashRef.current = 1;
    }
    prevSelectedRef.current = selected;
  }, [selected]);

  // Smoothly dissolve the blink back to 0 without React re-renders
  useFrame((_, delta) => {
    if (flashRef.current <= 0 || !meshRef.current) return;

    flashRef.current = Math.max(0, flashRef.current - delta * 1.8);
    const intensity = flashRef.current * 0.75;
    const mat = meshRef.current.material;

    if (Array.isArray(mat)) {
      mat.forEach((m) => {
        if (m) m.emissiveIntensity = intensity;
      });
    } else if (mat) {
      mat.emissiveIntensity = intensity;
    }
  });

  useEffect(() => {
    return () => {
      if (hovered) {
        document.body.style.cursor = 'auto';
      }
    };
  }, [hovered]);

  // Convert degrees to radians for Three.js using useMemo for performance
  const rotationRadians = useMemo(() => {
    const safeRotation = rotation || { pitch: 0, roll: 0, yaw: 0 };
    return [
      safeRotation.pitch * (Math.PI / 180),
      safeRotation.roll * (Math.PI / 180),
      safeRotation.yaw * (Math.PI / 180)
    ];
  }, [rotation]);

  const hasTexture = texture && texture !== 'none' && Boolean(TEXTURE_ASSETS[texture]);

  if (!visible) return null;

  return (
    <mesh
      ref={meshRef}
      position={position}
      rotation={rotationRadians}
      scale={scale}
      visible={visible}
      castShadow
      receiveShadow
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      <boxGeometry args={[size.width, size.height, size.depth]} />
      {hasTexture ? (
        <TexturedBoxMaterials
          textureId={texture}
          size={size}
          scale={scale}
        />
      ) : (
        <meshStandardMaterial
          color={color}
          emissive={0x2563eb}
          emissiveIntensity={0}
          roughness={0.5}
          metalness={0.1}
        />
      )}
    </mesh>
  );
}

export default Box;
