"use client";

import type { FilterCategory } from "@/data/projects";

const FILTERS: FilterCategory[] = ["All", "Software", "Research", "Client Work", "Hardware"];

interface ProjectFiltersProps {
  activeFilter: FilterCategory;
  onFilterChange: (filter: FilterCategory) => void;
  counts: Record<FilterCategory, number>;
}

export function ProjectFilters({
  activeFilter,
  onFilterChange,
  counts,
}: ProjectFiltersProps) {
  return (
    <div
      className="mb-8 flex flex-wrap items-center gap-2"
      role="group"
      aria-label="Filter projects by discipline"
    >
      {FILTERS.map((filter) => {
        const isActive = activeFilter === filter;
        return (
          <button
            key={filter}
            type="button"
            onClick={() => onFilterChange(filter)}
            aria-pressed={isActive}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors duration-200 ${
              isActive
                ? "border-[var(--accent)] bg-[var(--surface-elevated)] text-[var(--ink)]"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
            }`}
          >
            <span>{filter}</span>
            <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
              {counts[filter]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
