"use client";

import { ArrowUp } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PROFILE } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)] py-10">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-[var(--ink)]">{PROFILE.name}</p>
            <p className="mt-1 font-mono text-xs text-[var(--ink-muted)] tabular-nums">
              © {year} Hasin Ishrak · Systems in Motion
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {PROFILE.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                className="text-xs font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
              >
                {link.label}
              </a>
            ))}

            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
