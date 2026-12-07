"use client";

import { useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import type { Project } from "@/data/projects";

interface ProjectNodeProps {
  project: Project;
  isSelected: boolean;
  isHovered: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  onSelect: (slug: string) => void;
  onHoverChange: (slug: string | null) => void;
}

export function ProjectNode({
  project,
  isSelected,
  isHovered,
  isMobile,
  reducedMotion,
  onSelect,
  onHoverChange,
}: ProjectNodeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Group>(null);
  const targetScale = useRef(1);

  const phaseOffset = useMemo(() => {
    let sum = 0;
    for (let i = 0; i < project.slug.length; i += 1) {
      sum += project.slug.charCodeAt(i);
    }
    return (sum % 628) / 100;
  }, [project.slug]);

  const active = isSelected || isHovered;
  const baseColor = project.accentColor;
  const emissiveIntensity = isSelected ? 0.55 : isHovered ? 0.38 : 0.14;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const group = groupRef.current;
    const inner = innerRef.current;
    if (!group || !inner) return;

    targetScale.current = isSelected ? 1.24 : isHovered ? 1.14 : 1;
    const nextScale = THREE.MathUtils.lerp(
      group.scale.x,
      targetScale.current,
      1 - Math.exp(-8 * dt)
    );
    group.scale.setScalar(nextScale);

    if (!reducedMotion) {
      const t = state.clock.elapsedTime + phaseOffset;
      group.position.y =
        project.nodePosition[1] + Math.sin(t * 0.9) * (isMobile ? 0.04 : 0.07);
      inner.rotation.y += dt * (active ? 0.65 : 0.25);
      inner.rotation.x = Math.sin(t * 0.45) * 0.16;
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (!isMobile) {
      document.body.style.cursor = "pointer";
      onHoverChange(project.slug);
    }
  };

  const handlePointerOut = () => {
    if (!isMobile) {
      document.body.style.cursor = "auto";
      onHoverChange(null);
    }
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect(project.slug);
  };

  return (
    <group
      ref={groupRef}
      position={project.nodePosition}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {/* Generous invisible hit sphere for easy mobile tap & desktop picking */}
      <mesh visible={false}>
        <sphereGeometry args={[isMobile ? 0.72 : 0.55, 10, 10]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>

      {/* Outer selection halo ring (geometry only, subtle) */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.42, 0.445, isMobile ? 24 : 36]} />
        <meshBasicMaterial
          color={baseColor}
          transparent
          opacity={isSelected ? 0.85 : isHovered ? 0.5 : 0.15}
          side={THREE.DoubleSide}
        />
      </mesh>

      <group ref={innerRef}>
        {project.diagramType === "aether" && (
          <>
            {/* Progress rings + habit grid bars */}
            <mesh rotation={[0.45, 0.2, 0]}>
              <torusGeometry args={[0.28, 0.025, 10, isMobile ? 24 : 40]} />
              <meshStandardMaterial
                color={baseColor}
                emissive={baseColor}
                emissiveIntensity={emissiveIntensity}
                roughness={0.3}
                metalness={0.6}
              />
            </mesh>
            <mesh rotation={[-0.6, 0.7, 0]}>
              <torusGeometry args={[0.19, 0.02, 8, isMobile ? 20 : 32]} />
              <meshStandardMaterial
                color="#F2F0E9"
                roughness={0.35}
                metalness={0.5}
              />
            </mesh>
            <mesh>
              <boxGeometry args={[0.11, 0.11, 0.11]} />
              <meshStandardMaterial
                color={baseColor}
                emissive={baseColor}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
          </>
        )}

        {project.diagramType === "fusionboard" && (
          <>
            {/* Connected peer nodes + collaborative plane */}
            <mesh rotation={[0.25, 0.4, 0]}>
              <octahedronGeometry args={[0.22, 0]} />
              <meshStandardMaterial
                color={baseColor}
                emissive={baseColor}
                emissiveIntensity={emissiveIntensity}
                wireframe
              />
            </mesh>
            <mesh position={[0.22, 0.14, 0.08]}>
              <sphereGeometry args={[0.06, 12, 12]} />
              <meshStandardMaterial color="#FF765E" emissive="#FF765E" emissiveIntensity={0.4} />
            </mesh>
            <mesh position={[-0.22, -0.1, 0.12]}>
              <sphereGeometry args={[0.06, 12, 12]} />
              <meshStandardMaterial color="#8DD8D0" emissive="#8DD8D0" emissiveIntensity={0.4} />
            </mesh>
            <mesh position={[0.05, -0.22, -0.15]}>
              <sphereGeometry args={[0.055, 12, 12]} />
              <meshStandardMaterial color="#F2F0E9" />
            </mesh>
          </>
        )}

        {project.diagramType === "cattle-mtl" && (
          <>
            {/* Shared backbone core branching into 3 task heads */}
            <mesh>
              <icosahedronGeometry args={[0.16, 0]} />
              <meshStandardMaterial
                color="#F2F0E9"
                roughness={0.25}
                metalness={0.7}
              />
            </mesh>
            <mesh position={[0, 0.27, 0]}>
              <boxGeometry args={[0.09, 0.09, 0.09]} />
              <meshStandardMaterial
                color={baseColor}
                emissive={baseColor}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
            <mesh position={[-0.23, -0.16, 0.08]}>
              <boxGeometry args={[0.09, 0.09, 0.09]} />
              <meshStandardMaterial
                color="#8DD8D0"
                emissive="#8DD8D0"
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
            <mesh position={[0.23, -0.16, -0.08]}>
              <boxGeometry args={[0.09, 0.09, 0.09]} />
              <meshStandardMaterial
                color={baseColor}
                emissive={baseColor}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
          </>
        )}

        {project.diagramType === "bdbbq" && (
          <>
            {/* Paired bilingual matrices (EN / BN symmetry) */}
            <mesh position={[-0.09, 0, 0]} rotation={[0.2, 0.5, 0]}>
              <boxGeometry args={[0.04, 0.34, 0.26]} />
              <meshStandardMaterial
                color={baseColor}
                emissive={baseColor}
                emissiveIntensity={emissiveIntensity}
                roughness={0.3}
              />
            </mesh>
            <mesh position={[0.09, 0, 0]} rotation={[0.2, 0.5, 0]}>
              <boxGeometry args={[0.04, 0.34, 0.26]} />
              <meshStandardMaterial
                color="#F2F0E9"
                wireframe
              />
            </mesh>
          </>
        )}

        {project.diagramType === "arcade" && (
          <>
            {/* Architectural cantilevered wireframe frames */}
            <mesh rotation={[0.25, 0.35, 0]}>
              <boxGeometry args={[0.32, 0.32, 0.32]} />
              <meshStandardMaterial
                color={baseColor}
                emissive={baseColor}
                emissiveIntensity={emissiveIntensity}
                wireframe
              />
            </mesh>
            <mesh position={[0.07, -0.06, 0.06]} rotation={[0.25, 0.35, 0]}>
              <boxGeometry args={[0.2, 0.14, 0.26]} />
              <meshStandardMaterial color="#19222C" roughness={0.3} metalness={0.7} />
            </mesh>
          </>
        )}

        {project.diagramType === "robot-car" && (
          <>
            {/* Gimbal rings + directional vector cone */}
            <mesh rotation={[Math.PI / 3, 0, 0]}>
              <torusGeometry args={[0.25, 0.02, 8, isMobile ? 20 : 32]} />
              <meshStandardMaterial
                color={baseColor}
                emissive={baseColor}
                emissiveIntensity={emissiveIntensity}
              />
            </mesh>
            <mesh rotation={[0, 0, -Math.PI / 4]}>
              <coneGeometry args={[0.11, 0.28, 6]} />
              <meshStandardMaterial color="#F2F0E9" roughness={0.3} metalness={0.75} />
            </mesh>
          </>
        )}
      </group>
    </group>
  );
}
