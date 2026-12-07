"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type Project } from "@/data/projects";

interface SceneFallbackProps {
  selectedSlug: string;
  onSelect: (slug: string) => void;
  reason?: "reduced-motion" | "no-webgl" | "static";
}

const NODE_COORDS: Record<string, { x: number; y: number }> = {
  "aether-goals": { x: 108, y: 102 },
  fusionboard: { x: 392, y: 98 },
  "cattle-health-monitoring": { x: 88, y: 230 },
  bdbbq: { x: 412, y: 230 },
  "arcade-architects": { x: 138, y: 354 },
  "gesture-controlled-robot-car": { x: 362, y: 354 },
};

export function SceneFallback({
  selectedSlug,
  onSelect,
  reason = "static",
}: SceneFallbackProps) {
  const activeProject: Project =
    PROJECTS.find((p) => p.slug === selectedSlug) ?? PROJECTS[0];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2 text-xs font-mono text-[var(--ink-muted)]">
        <span>ATLAS TELEMETRY · 6 SYSTEMS</span>
        <span>
          {reason === "no-webgl"
            ? "2D FALLBACK"
            : reason === "reduced-motion"
              ? "REDUCED MOTION"
              : "INTERACTIVE MAP"}
        </span>
      </div>

      <div className="relative my-2 flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 500 440"
          className="h-full max-h-[340px] w-full"
          role="img"
          aria-label="Interactive Engineering System Map showing Hasin Ishrak's six core projects"
        >
          <defs>
            <pattern id="atlas-subgrid" width="25" height="25" patternUnits="userSpaceOnUse">
              <path
                d="M 25 0 L 0 0 0 25"
                fill="none"
                stroke="rgba(242, 240, 233, 0.04)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="500" height="440" fill="url(#atlas-subgrid)" />

          <circle
            cx="250"
            cy="220"
            r="145"
            fill="none"
            stroke="rgba(242, 240, 233, 0.10)"
            strokeDasharray="4 6"
          />
          <circle
            cx="250"
            cy="220"
            r="84"
            fill="none"
            stroke="rgba(141, 216, 208, 0.18)"
          />

          {PROJECTS.map((project) => {
            const pt = NODE_COORDS[project.slug] ?? { x: 250, y: 220 };
            const isSelected = project.slug === activeProject.slug;
            return (
              <g key={project.slug}>
                <line
                  x1="250"
                  y1="220"
                  x2={pt.x}
                  y2={pt.y}
                  stroke={
                    isSelected
                      ? project.accentColor
                      : "rgba(242, 240, 233, 0.16)"
                  }
                  strokeWidth={isSelected ? 1.8 : 1}
                  strokeDasharray={isSelected ? undefined : "3 4"}
                />
              </g>
            );
          })}

          <g transform="translate(250, 220)">
            <polygon
              points="0,-28 24,-14 24,14 0,28 -24,14 -24,-14"
              fill="#121820"
              stroke="#8DD8D0"
              strokeWidth="1.5"
            />
            <circle cx="0" cy="0" r="6" fill="#FF765E" />
          </g>

          {PROJECTS.map((project) => {
            const pt = NODE_COORDS[project.slug] ?? { x: 250, y: 220 };
            const isSelected = project.slug === activeProject.slug;
            return (
              <g
                key={project.slug}
                transform={`translate(${pt.x}, ${pt.y})`}
                className="cursor-pointer"
                onClick={() => onSelect(project.slug)}
                role="button"
                tabIndex={0}
                aria-label={`Select ${project.title}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect(project.slug);
                  }
                }}
              >
                <circle
                  r={isSelected ? 24 : 18}
                  fill="#0B0E12"
                  stroke={isSelected ? project.accentColor : "rgba(242,240,233,0.28)"}
                  strokeWidth={isSelected ? 2 : 1.2}
                />
                <circle r={5} fill={project.accentColor} />
                <text
                  y={isSelected ? 40 : 34}
                  textAnchor="middle"
                  fill={isSelected ? "#F2F0E9" : "#A0A8B2"}
                  fontSize="11"
                  fontFamily="monospace"
                >
                  {project.shortTitle}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-col gap-2 border-t border-[var(--border)] pt-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-[var(--accent-secondary)]">
              {activeProject.indexLabel}
            </span>
            <p className="truncate text-sm font-medium text-[var(--ink)]">
              {activeProject.title}
            </p>
          </div>
          <p className="truncate text-xs text-[var(--ink-muted)]">
            {activeProject.category}
          </p>
        </div>
        <Link
          href={`/work/${activeProject.slug}`}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
        >
          Open Case Study
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
