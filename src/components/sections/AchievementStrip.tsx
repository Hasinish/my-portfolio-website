import { Container } from "@/components/ui/Container";
import { PROFILE } from "@/data/profile";

export function AchievementStrip() {
  return (
    <section
      aria-label="Verified academic and engineering highlights"
      className="border-b border-[var(--border)] bg-[var(--surface)]"
    >
      <Container>
        <dl className="grid grid-cols-1 divide-y divide-[var(--border)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {PROFILE.achievements.map((item) => (
            <div key={item.label} className="px-1 py-6 sm:px-5 lg:py-7">
              <dt className="font-mono text-xs text-[var(--ink-muted)]">{item.label}</dt>
              <dd className="mt-2 font-mono text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)] tabular-nums sm:text-[1.75rem]">
                {item.value}
              </dd>
              <dd className="mt-1 text-xs text-[var(--ink-muted)]">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
