'use client';

import { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

function OrionModel({ carrier, running }: { carrier: boolean; running: boolean }) {
  const root = useRef<THREE.Group>(null);
  const assemblyStart = useRef(performance.now());
  const { scene } = useGLTF('/models/orion.glb');

  useEffect(() => {
    assemblyStart.current = performance.now();
    scene.traverse((node) => {
      if (!(node instanceof THREE.Mesh)) return;
      if (node.name.toLowerCase().includes('carrierload')) node.visible = carrier;
      const name = node.name.toLowerCase();
      const group = name.includes('robotbody') ? 0 : name.includes('wheel') || name.includes('axle') ? 1 : name.includes('platform') || name.includes('deck') || name.includes('skirt') ? 2 : name.includes('lidar') ? 3 : name.includes('sensor') || name.includes('control') || name.includes('button') ? 4 : name.includes('led') ? 5 : name.includes('load') ? 6 : 4;
      node.userData.orionAssemblyTarget = node.position.clone();
      node.userData.orionAssemblyDelay = group * 0.55;
      node.position.add(new THREE.Vector3((group % 2 ? 0.45 : -0.45), 0.3, 0.45 + group * 0.15));
      node.castShadow = true;
      node.receiveShadow = true;
    });
  }, [carrier, scene]);

  useFrame((_, delta) => {
    if (!root.current || !running) return;
    const elapsed = (performance.now() - assemblyStart.current) / 1000;
    scene.traverse((node) => {
      const target = node.userData.orionAssemblyTarget as THREE.Vector3 | undefined;
      if (!target) return;
      const delay = node.userData.orionAssemblyDelay as number;
      const progress = THREE.MathUtils.clamp((elapsed - delay) / 0.8, 0, 1);
      node.position.lerp(target, 1 - Math.pow(0.001, delta * Math.max(progress, 0.01)));
      if (progress >= 1) node.position.copy(target);
    });
    root.current.position.x = Math.sin(Date.now() * 0.00045) * 0.22;
    scene.traverse((node) => {
      if (node.name.toLowerCase().includes('wheel') || node.name.toLowerCase().includes('drive')) {
        node.rotation.y += delta * 3;
      }
    });
  });

  return <group ref={root} rotation={[-0.12, 0.35, 0]} scale={0.0014}><primitive object={scene} /></group>;
}

export default function OrionViewer({ carrier, running }: { carrier: boolean; running: boolean }) {
  return (
    <div className="h-[430px] w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70">
      <Canvas shadows camera={{ position: [1.8, 1.4, 2.2], fov: 35 }}>
        <color attach="background" args={['#020617']} />
        <ambientLight intensity={1.8} />
        <directionalLight position={[3, 5, 4]} intensity={3} castShadow />
        <Environment preset="city" />
        <OrionModel carrier={carrier} running={running} />
        <OrbitControls enablePan={false} minDistance={1.2} maxDistance={4} />
      </Canvas>
    </div>
  );
}

useGLTF.preload('/models/orion.glb');
