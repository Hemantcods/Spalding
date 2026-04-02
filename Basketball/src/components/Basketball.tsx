import { Float } from "@react-three/drei";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { useLayoutEffect } from "react";

export function Basketball() {
  const gltf = useGLTF("/model/basketball.glb");

  useLayoutEffect(() => {
    gltf.scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const material = mesh.material as THREE.MeshStandardMaterial;

        // Use the model's default material/texture
        material.needsUpdate = true;
      }
    });
  }, [gltf]);

  return (
    <Float speed={0.8} rotationIntensity={0.1} floatIntensity={0.2}>
      <primitive object={gltf.scene} scale={1.5} castShadow receiveShadow />
    </Float>
  );
}

useGLTF.preload("/model/basketball.glb");
