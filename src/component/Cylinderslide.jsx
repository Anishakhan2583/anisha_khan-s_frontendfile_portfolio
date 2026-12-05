import * as THREE from 'three';
import { useTexture } from '@react-three/drei';
import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';

function Cylinderslide({ activeProject, setActiveProject }) {
  const baseTexture = useTexture('./cylimage.png');
  const groupRef = useRef(null);
  const [hoveredPart, setHoveredPart] = useState(null);

  // Cylinder ko ghumana (jab tak mouse us par na ho)
  useFrame((state, delta) => {
    if (hoveredPart === null && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.6;
    }
  });

  // 3 Projects ke liye cylinder ke 3 curved hissay
const segments =[0,1,2];
  const segmentAngle = (Math.PI * 2) / segments.length;

  return (
    <group rotation={[0, 1.4, 0.5]}>
      <group ref={groupRef}>
        {segments.map((index) => {
          // Ek hi image ko 3 barabar hisson mein crop karke lagana
          const partTexture = baseTexture.clone();
          partTexture.repeat.set(1 / segments.length, 1);
          partTexture.offset.set(index / segments.length, 0);
          partTexture.needsUpdate = true;

          return (
            <mesh
              key={index}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredPart(index);
                setActiveProject(index);
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                setHoveredPart(null);
                document.body.style.cursor = 'auto';
              }}
              onClick={(e) => {
                e.stopPropagation();
                setActiveProject(index);
              }}
            >
                            <cylinderGeometry
                args={[
                  1.5, // Top radius (pehle 1.5 tha)
                  1.5, // Bottom radius (pehle 1.5 tha)
                  2.5, // Height (pehle 1.5 tha)
                  32,
                  1,
                  true,
                  index * segmentAngle,
                  segmentAngle,
                ]}
              />

              <meshStandardMaterial
                map={partTexture}
                transparent
                side={THREE.DoubleSide}
                emissive={activeProject === index ? '#ffffff' : '#000000'}
                emissiveIntensity={activeProject === index ? 0.15 : 0}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

export default Cylinderslide;
