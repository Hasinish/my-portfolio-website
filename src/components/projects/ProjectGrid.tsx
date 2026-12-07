"use client";

import { useMemo, useState } from "react";
import { PROJECTS, type FilterCategory } from "@/data/projects";
import { ProjectFilters } from "./ProjectFilters";
import { ProjectCard } from "./ProjectCard";

const ASYMMETRIC_SPANS = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-6",
  "lg:col-span-6",
  "lg:col-span-7",
  "lg:col-span-5",
];

export function ProjectGrid() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");

  const counts = useMemo<Record<FilterCategory, number>>(() => {
    return {
      All: PROJECTS.length,
      Software: PROJECTS.filter((p) => p.filterGroup === "Software").length,
      Research: PROJECTS.filter((p) => p.filterGroup === "Research").length,
      "Client Work": PROJECTS.filter((p) => p.filterGroup === "Client Work").length,
      Hardware: PROJECTS.filter((p) => p.filterGroup === "Hardware").length,
    };
  }, []);

  const visibleProjects = useMemo(() => {
    if (activeFilter === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.filterGroup === activeFilter);
  }, [activeFilter]);

  return (
    <div>
      <ProjectFilters
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        counts={counts}
      />

      {visibleProjects.length === 0 ? (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 text-sm text-[var(--ink-muted)]">
          No projects match the selected filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {visibleProjects.map((project, index) => {
            const spanClass =
              activeFilter === "All"
                ? ASYMMETRIC_SPANS[index % ASYMMETRIC_SPANS.length]
                : visibleProjects.length === 1
                  ? "lg:col-span-12"
                  : "lg:col-span-6";

            return (
              <ProjectCard key={project.slug} project={project} spanClass={spanClass} />
            );
          })}
        </div>
      )}
    </div>
  );
}
