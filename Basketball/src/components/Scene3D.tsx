import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Basketball } from './Basketball';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { MotionValue } from 'motion/react';

interface Scene3DProps {
  scrollYProgress: MotionValue<number>;
}

function MovingBasketball({ scrollYProgress }: Scene3DProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;

    const progress = scrollYProgress.get();
    const { y: mouseY } = state.mouse;

    // Manual interpolation based on progress
    // Section 0 (Hero): [0, 0, 0], Scale 1
    // Section 1 (Features): [4, 0, 0], Scale 1.2
    // Section 2 (ProductDetails): [-4, 0, 0], Scale 0.8
    // Section 3 (Footer): [0, -10, 0], Scale 0.5

    let targetX = 0;
    let targetY = 0;
    let targetScale = 1;
    let targetRotateZ = 0;

    if (progress < 0.3) {
      // Hero to Features
      const t = progress / 0.3;
      targetX = THREE.MathUtils.lerp(0, 4, t);
      targetScale = THREE.MathUtils.lerp(1, 1.2, t);
      targetRotateZ = THREE.MathUtils.lerp(0, Math.PI / 4, t);
    } else if (progress < 0.6) {
      // Features to ProductDetails
      const t = (progress - 0.3) / 0.3;
      targetX = THREE.MathUtils.lerp(4, -4, t);
      targetScale = THREE.MathUtils.lerp(1.2, 0.8, t);
      targetRotateZ = THREE.MathUtils.lerp(Math.PI / 4, -Math.PI / 4, t);
    } else {
      // ProductDetails to Footer
      const t = (progress - 0.6) / 0.4;
      targetX = THREE.MathUtils.lerp(-4, 0, t);
      targetY = THREE.MathUtils.lerp(0, -10, t);
      targetScale = THREE.MathUtils.lerp(0.8, 0.5, t);
      targetRotateZ = THREE.MathUtils.lerp(-Math.PI / 4, Math.PI, t);
    }

    // Smoothly lerp to targets
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.1);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.1);
    groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.1));
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetRotateZ, 0.1);

    // Constant slow spin
    groupRef.current.rotation.y += 0.005;
    // Subtle mouse follow
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mouseY * 0.3, 0.05);
  });

  return (
    <group ref={groupRef}>
      <Suspense fallback={null}>
        <Basketball />
      </Suspense>
    </group>
  );
}

export function Scene3D({ scrollYProgress }: Scene3DProps) {
  return (
    <Canvas camera={{ position: [0, 0, 10], fov: 45 }} shadows gl={{ outputColorSpace: THREE.SRGBColorSpace }}>
      <hemisphereLight groundColor="#8f3c04" intensity={0.45} />
      <ambientLight intensity={0.15} />

      <directionalLight
        position={[5, 8, 7]}
        intensity={2.8}
        color="#ffdfbf"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={40}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
      />

      <pointLight position={[-4, 3, 6]} intensity={1.2} color="#ff9800" />
      <pointLight position={[4, -3, 4]} intensity={0.8} color="#ff6f00" />
      <pointLight position={[0, 2, -5]} intensity={0.6} color="#ffffff" />

      <MovingBasketball scrollYProgress={scrollYProgress} />

      <ContactShadows
        position={[0, -4, 0]}
        opacity={0.3}
        scale={10}
        blur={2.5}
        far={4.5}
      />
    </Canvas>
  );
}
