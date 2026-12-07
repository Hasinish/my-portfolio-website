"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SKILL_GROUPS } from "@/data/skills";
import { PROJECTS } from "@/data/projects";

export function Skills() {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  return (
    <section
      id="skills"
      className="border-b border-[var(--border)] bg-[var(--surface)]/40 py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          title="Technical Capabilities"
          description="Grouped by engineering domain and traced directly to shipped software, research, and hardware systems."
        />

        {/* Project-association filter bar */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <span className="mr-2 font-mono text-xs text-[var(--ink-muted)]">
            Highlight by project:
          </span>
          <button
            type="button"
            onClick={() => setSelectedSlug(null)}
            aria-pressed={selectedSlug === null}
            className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
              selectedSlug === null
                ? "border-[var(--accent)] bg-[var(--surface-elevated)] text-[var(--ink)]"
                : "border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            All Capabilities
          </button>
          {PROJECTS.map((project) => {
            const active = selectedSlug === project.slug;
            return (
              <button
                key={project.slug}
                type="button"
                onClick={() =>
                  setSelectedSlug((prev) =>
                    prev === project.slug ? null : project.slug
                  )
                }
                aria-pressed={active}
                className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? "border-[var(--accent-secondary)] bg-[var(--surface-elevated)] text-[var(--ink)]"
                    : "border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {project.shortTitle}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
            >
              <div>
                <h3 className="text-base font-semibold tracking-[-0.01em] text-[var(--ink)]">
                  {group.category}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {group.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const isHighlighted =
                      selectedSlug !== null && item.projects.includes(selectedSlug);
                    const isDimmed =
                      selectedSlug !== null && !item.projects.includes(selectedSlug);

                    return (
                      <span
                        key={item.name}
                        className={`rounded-md border px-2.5 py-1 font-mono text-xs transition-opacity ${
                          isHighlighted
                            ? "border-[var(--accent-secondary)] bg-[var(--surface-elevated)] text-[var(--ink)]"
                            : isDimmed
                              ? "border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] opacity-35"
                              : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink)]"
                        }`}
                      >
                        {item.name}
                      </span>
                    );
                  })}
                </div>
              </div>

              {selectedSlug ? (
                <div className="mt-5 border-t border-[var(--border)] pt-3">
                  <Link
                    href={`/work/${selectedSlug}`}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--accent-secondary)] hover:text-[var(--ink)]"
                  >
                    Inspect project
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
