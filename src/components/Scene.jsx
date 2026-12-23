import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { Suspense, useEffect } from 'react';
import Box from './Box.jsx';

function Scene({ 
  objects = [], 
  selectedObjectId = null,
  onSelectObject = () => {},
  autoRotate = false, 
  autoRotateSpeed = 0.5,
  ambientIntensity = 0.5,
  directionalIntensity = 1,
  directionalPosition = [5, 10, 5],
  directionalColor = 0xffffff,
  pointIntensity = 0.5,
  pointPosition = [0, 5, 0],
  ambientVisible = true,
  directionalVisible = true,
  pointVisible = true,
}) {
  useEffect(() => {
    // Set up Three.js scene with soft downward lighting
    // This is handled by React Three Fiber's Canvas component
  }, [autoRotate, autoRotateSpeed]);

  return (
    <div className="w-full h-full">
      <Canvas
        shadows
        camera={{ position: [5, 5, 5], fov: 75 }}
        onPointerMissed={() => onSelectObject(null)}
      >
        <Suspense fallback={null}>
          {ambientVisible && <ambientLight intensity={ambientIntensity} />}
          
          {directionalVisible && (
            <directionalLight
              position={directionalPosition}
              color={directionalColor}
              intensity={directionalIntensity}
              castShadow
              shadow-mapSize={[1024, 1024]}
            />
          )}
          
          {pointVisible && (
            <pointLight position={pointPosition} intensity={pointIntensity} />
          )}
          
          <Environment preset="city" />
          
          {objects.map(obj => (
            <Box
              key={obj.id}
              size={obj.meshSize}
              position={obj.transform.position}
              rotation={obj.transform.rotation}
              scale={obj.transform.scale}
              color={obj.material.color}
              texture={obj.material?.texture || 'none'}
              visible={obj.visible}
              locked={obj.locked}
              selected={obj.id === selectedObjectId}
              onSelect={() => onSelectObject(obj.id)}
            />
          ))}
          
          <OrbitControls
            enableDamping
            dampingFactor={0.05}
            autoRotate={autoRotate}
            autoRotateSpeed={autoRotateSpeed}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default Scene;
