"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, PenTool } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROFILE } from "@/data/profile";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              title="Let's build something rigorous."
              description="Reach out directly via email or inspect my code, research, and engineering profiles below."
              className="mb-8"
            />

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-[var(--bg)] transition-colors hover:bg-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {PROFILE.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--accent-secondary)]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy Email
                  </>
                )}
              </button>
            </div>

            {/* Subtle Beyond Code note */}
            <div className="mt-10 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-medium text-[var(--ink)]">
                  <PenTool className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>Beyond Code — {PROFILE.beyondCode.label}</span>
                </div>
                <a
                  href={PROFILE.beyondCode.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent-secondary)] hover:text-[var(--ink)]"
                >
                  {PROFILE.beyondCode.handle}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                {PROFILE.beyondCode.description}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface)]">
              {PROFILE.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[var(--surface-elevated)]"
                >
                  <div>
                    <p className="text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
                      {link.label}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-[var(--ink-muted)]">
                      {link.handle}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    {link.note ? (
                      <span className="hidden font-mono text-[11px] text-[var(--ink-muted)] sm:inline">
                        {link.note}
                      </span>
                    ) : null}
                    <ArrowUpRight
                      className="h-4 w-4 text-[var(--ink-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--ink)]"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
