"use client";

import dynamic from "next/dynamic";
import { ArrowDownRight, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PROFILE } from "@/data/profile";

const HeroScene = dynamic(
  () => import("@/components/three/HeroScene").then((mod) => mod.HeroScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[430px] w-full flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:h-[490px] lg:h-[540px]">
        <div className="flex items-center justify-between font-mono text-[11px] text-[var(--ink-muted)]">
          <span>ENGINEERING SYSTEM MAP</span>
          <span>INITIALIZING</span>
        </div>
        <div className="flex flex-1 items-center justify-center atlas-grid-fine">
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            Loading 3D atlas...
          </span>
        </div>
        <div className="h-14 rounded-lg border border-[var(--border)] bg-[var(--bg)]/50" />
      </div>
    ),
  }
);

export function Hero() {
  return (
    <section
      id="home"
      className="relative border-b border-[var(--border)] bg-[var(--bg)] pb-16 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: clear identity & editorial typography */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-[var(--accent-secondary)]">
              {PROFILE.location} · {PROFILE.statusLabel}
            </p>

            <h1 className="mt-5 text-balance text-4xl font-semibold tracking-[-0.035em] text-[var(--ink)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              {PROFILE.headline}
            </h1>

            <p className="mt-6 max-w-[54ch] text-pretty text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
              {PROFILE.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="/#work" variant="primary">
                Explore Selected Work
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href={`mailto:${PROFILE.email}`}
                variant="secondary"
                external
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Get in Touch
              </ButtonLink>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[var(--border)] pt-6 sm:max-w-md">
              <div>
                <p className="font-mono text-xs text-[var(--ink-muted)]">Degree</p>
                <p className="mt-1 text-sm font-medium text-[var(--ink)] tabular-nums">
                  BSc CS · 3.99 CGPA
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-[var(--ink-muted)]">Focus Areas</p>
                <p className="mt-1 text-sm font-medium text-[var(--ink)]">
                  Full-Stack · AI · Systems
                </p>
              </div>
            </div>
          </div>

          {/* Right column: interactive 3D Engineering System Map */}
          <div className="lg:col-span-6">
            <HeroScene />
          </div>
        </div>
      </Container>
    </section>
  );
}
