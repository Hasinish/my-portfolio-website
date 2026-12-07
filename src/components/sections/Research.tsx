import Link from "next/link";
import { ArrowUpRight, FileText, GitBranch } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BDBBQ_CATEGORIES } from "@/data/projects";

export function Research() {
  return (
    <section
      id="research"
      className="border-b border-[var(--border)] bg-[var(--surface)]/50 py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          title="Research & Academic Systems"
          description="Peer-reviewed and thesis work grounded in multi-task computer vision optimization and culturally grounded LLM bias evaluation."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Thesis Study */}
          <article className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span className="text-[var(--accent)]">
                  Undergraduate Thesis · BRAC University
                </span>
                <span className="text-[var(--ink-muted)] tabular-nums">
                  Grade A+ (97 / 100)
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
                Multi-Task Deep Learning for Cattle Health Monitoring
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                Supervised by Dr. Md. Khalilur Rahman (2025–2026). Investigated negative transfer
                when optimizing Body Condition Scoring, Behavior Recognition, and Cow
                Re-Identification jointly across 50,000+ benchmark images.
              </p>

              {/* Conceptual pipeline breakdown */}
              <div className="mt-6 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4 atlas-grid-fine">
                <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                  Conceptual Methodology Flow
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <div className="rounded border border-[var(--border)] bg-[var(--surface)] p-3">
                    <p className="font-mono text-[11px] text-[var(--accent-secondary)]">
                      1. Front-End Vision
                    </p>
                    <p className="mt-1 text-xs text-[var(--ink)]">
                      RT-DETR detection &amp; SAM segmentation across 50,000+ images
                    </p>
                  </div>
                  <div className="rounded border border-[var(--border)] bg-[var(--surface)] p-3">
                    <p className="font-mono text-[11px] text-[var(--accent)]">
                      2. Deconfliction
                    </p>
                    <p className="mt-1 text-xs text-[var(--ink)]">
                      Task-private residual bottleneck adapters + PCGrad (44,000+ updates resolved)
                    </p>
                  </div>
                  <div className="rounded border border-[var(--border)] bg-[var(--surface)] p-3">
                    <p className="font-mono text-[11px] text-[var(--ink)]">
                      3. Joint Heads
                    </p>
                    <p className="mt-1 text-xs text-[var(--ink)]">
                      Body Condition Scoring, Behavior Recognition &amp; Cow Re-ID
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
              <span className="font-mono text-xs text-[var(--ink-muted)]">
                Defended &amp; Completed
              </span>
              <Link
                href="/work/cattle-health-monitoring"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
              >
                Read Thesis Case Study
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* BDBBQ Co-Authored Paper */}
          <article className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span className="text-[var(--accent-secondary)]">
                  Co-Authored NLP Research · arXiv:2611.12407v1
                </span>
                <span className="text-[var(--ink-muted)] tabular-nums">2026</span>
              </div>

              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
                BDBBQ: Bengali Social Bias Benchmark in LLMs
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                A bilingual question-answering benchmark built to evaluate social biases in Large
                Language Models across Bengali and English under ambiguous and disambiguated
                contexts, counterfactual swaps, and Unknown-answer calibration.
              </p>

              {/* Bilingual Composition */}
              <div className="mt-6 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="text-[var(--ink)] tabular-nums">
                    61,312 Total QA Records
                  </span>
                  <span className="text-[var(--ink-muted)] tabular-nums">
                    12 Categories · 214 Themes
                  </span>
                </div>

                {/* Equal bilingual split indicator */}
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="rounded border border-[var(--accent-secondary)]/40 bg-[var(--surface)] px-3 py-2">
                    <p className="font-mono text-[11px] text-[var(--accent-secondary)]">
                      English (BDBBQ_ENG)
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-semibold text-[var(--ink)] tabular-nums">
                      30,656 records
                    </p>
                  </div>
                  <div className="rounded border border-[var(--accent)]/40 bg-[var(--surface)] px-3 py-2">
                    <p className="font-mono text-[11px] text-[var(--accent)]">
                      Bengali (BDBBQ_BN)
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-semibold text-[var(--ink)] tabular-nums">
                      30,656 records
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {BDBBQ_CATEGORIES.map((category) => (
                    <span
                      key={category}
                      className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--ink-muted)]"
                    >
                      {category}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
                <a
                  href="https://arxiv.org/abs/2611.12407v1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--accent-secondary)] hover:text-[var(--ink)]"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  arXiv Preprint
                </a>
                <a
                  href="https://github.com/BDBBQ-Research/BDBBQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--ink-muted)] hover:text-[var(--ink)]"
                >
                  <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                  Repository &amp; Access
                </a>
              </div>

              <Link
                href="/work/bdbbq"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
              >
                Read Research Overview
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
