import { Float } from "@react-three/drei";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { useLayoutEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";

export function Basketball() {
  const gltf = useGLTF("/model/basketball.glb");
  const gltf_low=useGLTF("/model/basketball_low.glb")
  const [ready, setReady] = useState(false);
  const lowRef = useRef<THREE.Group>(null);
  const highRef = useRef<THREE.Group>(null);
  useLayoutEffect(() => {
    gltf_low.scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const material = mesh.material as THREE.MeshStandardMaterial;

        // Use the model's default material/texture
        material.needsUpdate = true;
        material.transparent=true
        material.opacity=1
        material.depthWrite = false;
      }
    });
    gltf.scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const material = mesh.material as THREE.MeshStandardMaterial;

        // Use the model's default material/texture
        material.needsUpdate = true;
        material.transparent=true
        material.opacity=0
        material.depthWrite = false;
      }
    });
    setReady(true)
    
  }, []);

    useFrame(() => {
    if (!ready) return;

    lowRef.current?.traverse((child: any) => {
      if (child.isMesh && child.material.opacity > 0) {
        child.material.opacity -= 0.02;
      }
    })
    highRef.current?.traverse((child: any) => {
      if (child.isMesh && child.material.opacity < 1) {
        child.material.opacity += 0.02;
      }
    });
})
  return (
    <Float speed={0.8} rotationIntensity={0.1} floatIntensity={0.2}>
      {/* <primitive object={gltf.scene} scale={1.5} castShadow receiveShadow />
       */}



       {/* LOW RES */}
      <primitive
        ref={lowRef}
        object={gltf_low.scene}
        scale={1.5}
        castShadow
        receiveShadow
      />

      {/* HIGH RES */}
      <primitive
        ref={highRef}
        object={gltf.scene}
        scale={1.5}
        castShadow
        receiveShadow
      />
    </Float>
  );
}

useGLTF.preload("/model/basketball_low.glb");
useGLTF.preload("/model/basketball.glb");
