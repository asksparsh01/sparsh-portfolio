"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Stars({ count = 4500 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Distribute in a sphere
      const r = 1.6 + Math.random() * 1.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      p[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      p[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      p[i * 3 + 2] = r * Math.cos(phi);
    }
    return p;
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x -= delta * 0.02;
    ref.current.rotation.y -= delta * 0.03;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#a5b4fc"
        size={0.008}
        sizeAttenuation
        depthWrite={false}
        opacity={0.9}
      />
    </Points>
  );
}

function Nebula() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.z = clock.elapsedTime * 0.04;
  });
  return (
    <mesh ref={ref} position={[0, 0, -3]}>
      <planeGeometry args={[14, 14]} />
      <shaderMaterial
        transparent
        uniforms={{
          uTime: { value: 0 }
        }}
        vertexShader={`
          varying vec2 vUv;
          void main(){
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
          }
        `}
        fragmentShader={`
          varying vec2 vUv;
          void main(){
            vec2 c = vUv - 0.5;
            float d = length(c);
            vec3 col = mix(vec3(0.07,0.05,0.18), vec3(0.0), smoothstep(0.0,0.5,d));
            col += 0.25 * vec3(0.49,0.36,1.0) * (1.0 - smoothstep(0.0,0.35,d));
            col += 0.15 * vec3(0.13,0.82,0.93) * (1.0 - smoothstep(0.1,0.45,d));
            gl_FragColor = vec4(col, 1.0 - smoothstep(0.4,0.5,d));
          }
        `}
      />
    </mesh>
  );
}

export default function ParticleField() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 1], fov: 75 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <Nebula />
        <Stars />
      </Canvas>
      <div className="absolute inset-0 bg-radial-fade" />
      <div className="absolute inset-0 bg-grid-faint [background-size:60px_60px] opacity-40" />
      <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-bg to-transparent" />
    </div>
  );
}
