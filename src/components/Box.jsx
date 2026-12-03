import { useState, useMemo } from 'react';

function Box({ 
  size = { width: 1, height: 1, depth: 1 }, 
  position = [0, 0, 0], 
  rotation = { pitch: 0, roll: 0, yaw: 0 },
  scale = [1, 1, 1],
  color = 0x0f3460,
  visible = true,
  locked = false
}) {
  const [hovered, setHovered] = useState(false);

  // Convert degrees to radians for Three.js using useMemo for performance
  const rotationRadians = useMemo(() => {
    return [
      rotation.pitch * (Math.PI / 180),
      rotation.roll * (Math.PI / 180),
      rotation.yaw * (Math.PI / 180)
    ];
  }, [rotation]);

  // Null safety - default to zero rotation if undefined
  const safeRotation = rotation || { pitch: 0, roll: 0, yaw: 0 };

  if (!visible) return null;

  return (
    <mesh
      position={position}
      rotation={rotationRadians}
      scale={scale}
      visible={visible}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[size.width, size.height, size.depth]} />
      <meshStandardMaterial
        color={hovered ? 0x3b82f6 : color}
        roughness={0.5}
        metalness={0.1}
      />
    </mesh>
  );
}

export default Box;
