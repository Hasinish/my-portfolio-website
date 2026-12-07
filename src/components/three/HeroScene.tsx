"use client";

import React, { Component, Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { Canvas } from "@react-three/fiber";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type Project } from "@/data/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useDeviceProfile } from "@/hooks/useDeviceProfile";
import { EngineeringMap } from "./EngineeringMap";
import { SceneFallback } from "./SceneFallback";

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    // Graceful fallback rendered
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function HeroScene() {
  const [selectedSlug, setSelectedSlug] = useState<string>(PROJECTS[0].slug);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();
  const { isMobile, webglSupported, ready } = useDeviceProfile();

  const activeSlug = hoveredSlug ?? selectedSlug;
  const activeProject: Project =
    PROJECTS.find((p) => p.slug === activeSlug) ?? PROJECTS[0];

  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  if (ready && !webglSupported) {
    return (
      <SceneFallback
        selectedSlug={selectedSlug}
        onSelect={setSelectedSlug}
        reason="no-webgl"
      />
    );
  }

  return (
    <div className="relative flex h-[430px] w-full flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] sm:h-[490px] lg:h-[540px]">
      {/* Subtle blueprint header strip */}
      <div className="pointer-events-none relative z-10 flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface)]/85 px-4 py-2.5 font-mono text-[11px] text-[var(--ink-muted)]">
        <span>ENGINEERING SYSTEM MAP</span>
        <span className="tabular-nums">
          {reducedMotion ? "STATIC MODE" : isMobile ? "TAP NODE" : "EXPLORE NODES"}
        </span>
      </div>

      {/* 3D Canvas stage */}
      <div className="relative flex-1 atlas-grid-fine">
        <WebGLErrorBoundary
          fallback={
            <SceneFallback
              selectedSlug={selectedSlug}
              onSelect={setSelectedSlug}
              reason="no-webgl"
            />
          }
        >
          <Canvas
            dpr={isMobile ? [1, 1.5] : [1, 2]}
            frameloop={reducedMotion ? "demand" : "always"}
            camera={{ position: [0, 0.2, isMobile ? 7.8 : 6.4], fov: 44 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            onPointerMissed={() => setHoveredSlug(null)}
          >
            <ambientLight intensity={0.65} />
            <directionalLight position={[5, 6, 5]} intensity={1.35} color="#F2F0E9" />
            <directionalLight position={[-4, -3, 3]} intensity={0.75} color="#8DD8D0" />
            <Suspense fallback={null}>
              <EngineeringMap
                selectedSlug={selectedSlug}
                hoveredSlug={hoveredSlug}
                isMobile={isMobile}
                reducedMotion={reducedMotion}
                onSelect={(slug) => {
                  setSelectedSlug(slug);
                  setHoveredSlug(null);
                }}
                onHoverChange={setHoveredSlug}
              />
            </Suspense>
          </Canvas>
        </WebGLErrorBoundary>
      </div>

      {/* Accessible keyboard-navigable node selector + live telemetry readout */}
      <div className="relative z-10 border-t border-[var(--border)] bg-[var(--surface)]/95 p-3.5 sm:p-4">
        <div
          className="mb-3 flex flex-wrap gap-1.5"
          role="tablist"
          aria-label="Engineering system nodes"
        >
          {PROJECTS.map((project) => {
            const isActive = project.slug === activeProject.slug;
            return (
              <button
                key={project.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedSlug(project.slug)}
                onMouseEnter={() => {
                  if (!isMobile) setHoveredSlug(project.slug);
                }}
                onMouseLeave={() => {
                  if (!isMobile) setHoveredSlug(null);
                }}
                className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  isActive
                    ? "border-[var(--accent)] bg-[var(--surface-elevated)] text-[var(--ink)]"
                    : "border-[var(--border)] bg-transparent text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                }`}
              >
                {project.shortTitle}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[var(--accent-secondary)]">
                {activeProject.indexLabel}
              </span>
              <h3 className="truncate text-sm font-semibold text-[var(--ink)]">
                {activeProject.title}
              </h3>
            </div>
            <p className="mt-0.5 line-clamp-1 text-xs text-[var(--ink-muted)]">
              {activeProject.tagline}
            </p>
          </div>
          <Link
            href={`/work/${activeProject.slug}`}
            className="inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
          >
            Case Study
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
