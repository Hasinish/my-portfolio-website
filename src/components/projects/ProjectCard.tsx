import Link from "next/link";
import { ArrowUpRight, ExternalLink, FileText, GitBranch } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectCardProps {
  project: Project;
  spanClass: string;
}

export function ProjectCard({ project, spanClass }: ProjectCardProps) {
  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition-colors duration-200 hover:border-[var(--border-strong)] ${spanClass}`}
    >
      <Link href={`/work/${project.slug}`} className="block focus-visible:outline-none">
        <ProjectVisual project={project} variant="card" />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[var(--ink-muted)]">
            <span>{project.category}</span>
            <span className="tabular-nums text-[var(--accent-secondary)]">{project.year}</span>
          </div>

          <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-2xl">
            <Link
              href={`/work/${project.slug}`}
              className="transition-colors group-hover:text-[var(--accent)]"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-3 max-w-[66ch] text-sm leading-relaxed text-[var(--ink-muted)] sm:text-[0.95rem]">
            {project.summary}
          </p>

          {project.outcomes[0] ? (
            <p className="mt-3 font-mono text-xs text-[var(--ink)]">
              Outcome: <span className="text-[var(--ink-muted)]">{project.outcomes[0]}</span>
            </p>
          ) : null}
        </div>

        <div className="mt-6 border-t border-[var(--border)] pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 6).map((tech) => (
              <span
                key={tech}
                className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
            >
              Read Case Study
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[var(--ink-muted)]">
              {project.links.repo ? (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink)]"
                >
                  <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                  Repo
                </a>
              ) : null}
              {project.links.demo ? (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--accent-secondary)] transition-colors hover:text-[var(--ink)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  {project.links.demoLabel ?? "Live"}
                </a>
              ) : null}
              {project.links.paper ? (
                <a
                  href={project.links.paper}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--accent-secondary)] transition-colors hover:text-[var(--ink)]"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  arXiv
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
