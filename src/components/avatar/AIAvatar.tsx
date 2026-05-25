"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

/**
 * Stylised AI avatar — a layered, animated glowing core.
 * No external assets required. Designed to feel like an AI consciousness
 * rather than a human face — futuristic and on-brand.
 */
function Core({ speaking = false }: { speaking?: boolean }) {
  const inner = useRef<THREE.Mesh>(null);
  const outer = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const pulse = speaking ? 1 + Math.sin(t * 8) * 0.08 : 1 + Math.sin(t * 1.6) * 0.03;
    if (inner.current) {
      inner.current.scale.setScalar(pulse);
      inner.current.rotation.y = t * 0.4;
      inner.current.rotation.x = t * 0.2;
    }
    if (outer.current) {
      outer.current.rotation.y = -t * 0.25;
      outer.current.rotation.z = t * 0.15;
    }
    if (ring.current) {
      ring.current.rotation.z = t * 0.6;
    }
  });

  return (
    <group>
      {/* Outer wireframe shell */}
      <mesh ref={outer}>
        <icosahedronGeometry args={[1.35, 1]} />
        <meshBasicMaterial color="#7c5cff" wireframe transparent opacity={0.35} />
      </mesh>

      {/* Inner glowing core */}
      <mesh ref={inner}>
        <icosahedronGeometry args={[0.85, 4]} />
        <shaderMaterial
          transparent
          uniforms={{
            uTime: { value: 0 },
            uColorA: { value: new THREE.Color("#7c5cff") },
            uColorB: { value: new THREE.Color("#22d3ee") }
          }}
          vertexShader={`
            varying vec3 vNormal;
            varying vec3 vPos;
            void main(){
              vNormal = normalize(normalMatrix * normal);
              vPos = position;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
            }
          `}
          fragmentShader={`
            varying vec3 vNormal;
            varying vec3 vPos;
            uniform vec3 uColorA;
            uniform vec3 uColorB;
            void main(){
              float fres = pow(1.0 - max(dot(vNormal, vec3(0.0,0.0,1.0)), 0.0), 2.0);
              vec3 col = mix(uColorA, uColorB, fres);
              gl_FragColor = vec4(col, 0.9);
            }
          `}
        />
      </mesh>

      {/* Orbit ring */}
      <mesh ref={ring} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[1.7, 0.012, 8, 96]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.7} />
      </mesh>

      {/* Soft halo */}
      <mesh>
        <sphereGeometry args={[2.2, 32, 32]} />
        <meshBasicMaterial color="#7c5cff" transparent opacity={0.04} />
      </mesh>
    </group>
  );
}

export default function AIAvatar({ speaking }: { speaking?: boolean }) {
  return (
    <div className="relative h-[280px] w-[280px] sm:h-[340px] sm:w-[340px] md:h-[420px] md:w-[420px]">
      <div className="absolute inset-0 rounded-full bg-accent/20 blur-3xl animate-pulse-soft" />
      <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.4} />
        <pointLight position={[3, 3, 3]} intensity={1.2} color="#7c5cff" />
        <pointLight position={[-3, -2, 2]} intensity={0.8} color="#22d3ee" />
        <Core speaking={speaking} />
      </Canvas>
    </div>
  );
}
