"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { PROJECTS } from "@/data/projects";
import { ProjectNode } from "./ProjectNode";

interface EngineeringMapProps {
  selectedSlug: string;
  hoveredSlug: string | null;
  isMobile: boolean;
  reducedMotion: boolean;
  onSelect: (slug: string) => void;
  onHoverChange: (slug: string | null) => void;
}

export function EngineeringMap({
  selectedSlug,
  hoveredSlug,
  isMobile,
  reducedMotion,
  onSelect,
  onHoverChange,
}: EngineeringMapProps) {
  const rigRef = useRef<THREE.Group>(null);
  const coreOuterRef = useRef<THREE.Mesh>(null);
  const coreRingRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.InstancedMesh>(null);

  const particleCount = isMobile ? 32 : 90;

  // Deterministic pseudo-random particle layout
  const particleData = useMemo(() => {
    const dummy = new THREE.Object3D();
    const items: { pos: [number, number, number]; scale: number }[] = [];
    for (let i = 0; i < particleCount; i += 1) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 3.2 + ((i * 17) % 10) * 0.24;
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.cos(phi) * 0.65;
      const z = radius * Math.sin(phi) * Math.sin(theta) * 0.7;
      const scale = 0.018 + ((i * 7) % 4) * 0.008;
      items.push({ pos: [x, y, z], scale });
    }
    return { dummy, items };
  }, [particleCount]);

  useEffect(() => {
    const mesh = particlesRef.current;
    if (!mesh) return;
    const { dummy, items } = particleData;
    items.forEach((item, idx) => {
      dummy.position.set(item.pos[0], item.pos[1], item.pos[2]);
      dummy.scale.setScalar(item.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [particleData]);

  // Precompute gentle curved filaments connecting central core (0,0,0) to each project node
  const filaments = useMemo(() => {
    return PROJECTS.map((project) => {
      const end = new THREE.Vector3(...project.nodePosition);
      const mid = end.clone().multiplyScalar(0.5);
      mid.y += 0.35;
      mid.z += end.x > 0 ? 0.25 : -0.25;
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0, 0, 0),
        mid,
        end
      );
      return {
        slug: project.slug,
        accentColor: project.accentColor,
        points: curve.getPoints(isMobile ? 16 : 26),
      };
    });
  }, [isMobile]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const rig = rigRef.current;
    const coreOuter = coreOuterRef.current;
    const coreRing = coreRingRef.current;
    if (!rig || !coreOuter || !coreRing) return;

    if (!reducedMotion) {
      // Smooth pointer parallax on desktop; gentle sway on mobile
      const targetRotY = isMobile
        ? Math.sin(state.clock.elapsedTime * 0.25) * 0.14
        : state.pointer.x * 0.22 + Math.sin(state.clock.elapsedTime * 0.18) * 0.06;
      const targetRotX = isMobile ? 0.04 : -state.pointer.y * 0.14;

      rig.rotation.y = THREE.MathUtils.lerp(
        rig.rotation.y,
        targetRotY,
        1 - Math.exp(-4 * dt)
      );
      rig.rotation.x = THREE.MathUtils.lerp(
        rig.rotation.x,
        targetRotX,
        1 - Math.exp(-4 * dt)
      );

      coreOuter.rotation.y += dt * 0.18;
      coreOuter.rotation.x += dt * 0.09;
      coreRing.rotation.z -= dt * 0.24;
    }
  });

  const activeSlug = hoveredSlug ?? selectedSlug;

  return (
    <group ref={rigRef} scale={isMobile ? 0.72 : 0.94}>
      {/* Central Geometric Engineering Core */}
      <group>
        <mesh ref={coreOuterRef}>
          <icosahedronGeometry args={[0.72, 1]} />
          <meshStandardMaterial
            color="#8DD8D0"
            wireframe
            transparent
            opacity={0.42}
          />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color="#19222C"
            roughness={0.25}
            metalness={0.85}
          />
        </mesh>
        <mesh ref={coreRingRef} rotation={[Math.PI / 2.3, 0.2, 0]}>
          <torusGeometry args={[1.05, 0.012, 8, isMobile ? 36 : 64]} />
          <meshBasicMaterial color="#FF765E" transparent opacity={0.55} />
        </mesh>
        <mesh rotation={[-Math.PI / 2.6, 0.4, 0]}>
          <torusGeometry args={[1.42, 0.008, 8, isMobile ? 36 : 64]} />
          <meshBasicMaterial color="#F2F0E9" transparent opacity={0.14} />
        </mesh>
      </group>

      {/* Structural Filaments */}
      {filaments.map((filament) => {
        const isActive = filament.slug === activeSlug;
        return (
          <Line
            key={filament.slug}
            points={filament.points}
            color={isActive ? filament.accentColor : "#46515E"}
            lineWidth={isActive ? 1.8 : 0.9}
            transparent
            opacity={isActive ? 0.95 : 0.4}
          />
        );
      })}

      {/* Six Project Nodes */}
      {PROJECTS.map((project) => (
        <ProjectNode
          key={project.slug}
          project={project}
          isSelected={project.slug === selectedSlug}
          isHovered={project.slug === hoveredSlug}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          onSelect={onSelect}
          onHoverChange={onHoverChange}
        />
      ))}

      {/* Instanced Ambient Spatial Reference Points (1 draw call) */}
      <instancedMesh ref={particlesRef} args={[undefined, undefined, particleCount]}>
        <sphereGeometry args={[1, 6, 6]} />
        <meshBasicMaterial color="#8DD8D0" transparent opacity={0.32} />
      </instancedMesh>
    </group>
  );
}
