import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, FileText, GitBranch } from "lucide-react";
import { BDBBQ_CATEGORIES, type Project } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { ProjectVisual } from "./ProjectVisual";

interface CaseStudyLayoutProps {
  project: Project;
  prev: Project;
  next: Project;
}

export function CaseStudyLayout({ project, prev, next }: CaseStudyLayoutProps) {
  return (
    <article className="pb-20 pt-10 sm:pt-14">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-8">
          <Link
            href="/#work"
            className="inline-flex min-h-[36px] items-center gap-2 font-mono text-xs text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Selected Work
          </Link>
        </nav>

        {/* Header */}
        <header className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--ink-muted)]">
            <span className="text-[var(--accent-secondary)]">{project.indexLabel}</span>
            <span>·</span>
            <span>{project.category}</span>
            <span>·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>

          <h1 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl lg:leading-[1.08]">
            {project.title}
          </h1>

          <p className="mt-5 max-w-[68ch] text-pretty text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
            {project.tagline}
          </p>

          {/* Verified action links */}
          {(project.links.repo || project.links.demo || project.links.paper) ? (
            <div className="mt-7 flex flex-wrap gap-3">
              {project.links.demo ? (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition-colors hover:bg-white"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  {project.links.demoLabel ?? "Live Demo"}
                </a>
              ) : null}
              {project.links.paper ? (
                <a
                  href={project.links.paper}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition-colors hover:bg-white"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Read arXiv Preprint
                </a>
              ) : null}
              {project.links.repo ? (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent-secondary)]"
                >
                  <GitBranch className="h-4 w-4" aria-hidden="true" />
                  View Repository
                </a>
              ) : null}
            </div>
          ) : null}
        </header>

        {/* Hero visual */}
        <figure className="mt-10 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
          <ProjectVisual project={project} variant="hero" />
          <figcaption className="border-t border-[var(--border)] px-4 py-3 font-mono text-xs text-[var(--ink-muted)]">
            {project.visualCaption}
          </figcaption>
        </figure>

        {/* Metadata bar */}
        <section
          aria-label="Project specifications"
          className="mt-10 grid grid-cols-1 gap-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div>
            <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
              Year
            </h2>
            <p className="mt-1.5 font-mono text-sm text-[var(--ink)] tabular-nums">
              {project.year}
            </p>
          </div>
          <div>
            <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
              Discipline
            </h2>
            <p className="mt-1.5 text-sm text-[var(--ink)]">{project.filterGroup}</p>
          </div>
          {project.institution ? (
            <div>
              <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                Institution
              </h2>
              <p className="mt-1.5 text-sm text-[var(--ink)]">{project.institution}</p>
            </div>
          ) : null}
          {project.supervisor ? (
            <div>
              <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                Supervisor
              </h2>
              <p className="mt-1.5 text-sm text-[var(--ink)]">{project.supervisor}</p>
            </div>
          ) : null}
          <div className="sm:col-span-2 lg:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
              Technologies
            </h2>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--ink)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Main narrative & engineering body */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <section>
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-2xl">
                Contribution &amp; Scope
              </h2>
              <p className="mt-3 max-w-[70ch] text-base leading-relaxed text-[var(--ink-muted)]">
                {project.contribution}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-2xl">
                Problem Statement
              </h2>
              <p className="mt-3 max-w-[70ch] text-base leading-relaxed text-[var(--ink-muted)]">
                {project.problem}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-2xl">
                Technical Approach
              </h2>
              <p className="mt-3 max-w-[70ch] text-base leading-relaxed text-[var(--ink-muted)]">
                {project.approach}
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-[var(--border)] pt-5">
                {project.architectureNotes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[var(--ink-muted)]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-secondary)]" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-2xl">
                Key Engineering Decisions
              </h2>
              <div className="mt-4 space-y-4">
                {project.decisions.map((decision) => (
                  <div
                    key={decision.title}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
                  >
                    <h3 className="text-base font-semibold text-[var(--ink)]">
                      {decision.title}
                    </h3>
                    <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[var(--ink-muted)]">
                      {decision.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* BDBBQ specific category matrix */}
            {project.slug === "bdbbq" ? (
              <section>
                <h2 className="text-xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-2xl">
                  Bilingual Benchmark Structure &amp; Social Categories
                </h2>
                <p className="mt-3 max-w-[70ch] text-sm leading-relaxed text-[var(--ink-muted)]">
                  The dataset spans 61,312 JSONL question-answering records split evenly between
                  English (30,656) and Bengali (30,656) across 12 social categories and 214
                  underlying themes. Access and licensing terms are governed directly by the
                  official repository.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {BDBBQ_CATEGORIES.map((cat) => (
                    <div
                      key={cat}
                      className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-xs text-[var(--ink)]"
                    >
                      {cat}
                    </div>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          {/* Right column: Features & Outcomes */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <h2 className="text-lg font-semibold text-[var(--ink)]">Key Capabilities</h2>
              <ul className="mt-4 space-y-2.5">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-muted)]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <h2 className="text-lg font-semibold text-[var(--ink)]">Verified Outcomes</h2>
              <ul className="mt-4 space-y-2.5">
                {project.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink)]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-secondary)]" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.disclaimer ? (
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-5 font-mono text-xs leading-relaxed text-[var(--ink-muted)]">
                {project.disclaimer}
              </div>
            ) : null}
          </aside>
        </div>

        {/* Genuine screenshot gallery for Aether Goals */}
        {project.screenshots && project.screenshots.length > 0 ? (
          <section className="mt-14">
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-2xl">
              Application Screenshots
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {project.screenshots.map((shot) => (
                <figure
                  key={shot.src}
                  className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]"
                >
                  <div className="relative aspect-[9/19] w-full bg-[var(--bg)]">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="border-t border-[var(--border)] px-4 py-2.5 font-mono text-xs text-[var(--ink-muted)]">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        {/* Previous / Next Case Study Navigation */}
        <nav
          aria-label="Adjacent case studies"
          className="mt-16 grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-10 sm:grid-cols-2"
        >
          <Link
            href={`/work/${prev.slug}`}
            className="group flex flex-col rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--border-strong)]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)]">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Previous System
            </span>
            <span className="mt-2 text-base font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
              {prev.title}
            </span>
          </Link>

          <Link
            href={`/work/${next.slug}`}
            className="group flex flex-col items-start rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--border-strong)] sm:items-end sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)]">
              Next System
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="mt-2 text-base font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
              {next.title}
            </span>
          </Link>
        </nav>
      </Container>
    </article>
  );
}
