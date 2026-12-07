import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="py-28 sm:py-36">
      <Container>
        <div className="max-w-xl">
          <p className="font-mono text-xs text-[var(--accent)]">ERROR 404 · ROUTE UNMAPPED</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
            That system node does not exist.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
            The route you requested is not in this engineering atlas. Return to the main index or
            browse the six documented projects.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition-colors hover:bg-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Return Home
            </Link>
            <Link
              href="/#work"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent-secondary)]"
            >
              Browse Selected Work
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
