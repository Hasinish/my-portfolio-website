import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EDUCATION, EXPERIENCES } from "@/data/experience";

export function Experience() {
  const primaryEdu = EDUCATION.find((e) => e.primary) ?? EDUCATION[0];
  const secondaryEdu = EDUCATION.filter((e) => !e.primary);

  return (
    <section id="experience" className="border-b border-[var(--border)] py-20 sm:py-24">
      <Container>
        <SectionHeading
          title="Education & Experience"
          description="Academic foundation at BRAC University alongside teaching Java fundamentals and building AI-integrated automation tools."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Education column */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span className="text-[var(--accent-secondary)]">Primary Degree</span>
                <span className="tabular-nums text-[var(--ink-muted)]">
                  {primaryEdu.period}
                </span>
              </div>

              <h3 className="mt-3 text-xl font-semibold text-[var(--ink)]">
                {primaryEdu.institution}
              </h3>
              <p className="mt-1 text-sm font-medium text-[var(--ink)]">
                {primaryEdu.degree}
              </p>
              <p className="mt-2 font-mono text-sm text-[var(--accent)] tabular-nums">
                {primaryEdu.result}
              </p>
              <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">
                {primaryEdu.status}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-[var(--border)] pt-4">
                {primaryEdu.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-muted)]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-secondary)]" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Compact earlier education timeline */}
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                Earlier Academic Record
              </h4>
              <div className="mt-4 space-y-3 divide-y divide-[var(--border)]">
                {secondaryEdu.map((edu, index) => (
                  <div key={edu.id} className={index > 0 ? "pt-3" : ""}>
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-sm font-medium text-[var(--ink)]">
                        {edu.institution}
                      </p>
                      <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                      {edu.degree} ·{" "}
                      <span className="font-mono text-[var(--ink)] tabular-nums">
                        {edu.result}
                      </span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Experience column */}
          <div className="space-y-5 lg:col-span-7">
            {EXPERIENCES.map((exp) => (
              <article
                key={exp.id}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold tracking-[-0.01em] text-[var(--ink)] sm:text-xl">
                    {exp.role}
                  </h3>
                  <span className="font-mono text-xs text-[var(--accent-secondary)] tabular-nums">
                    {exp.period}
                  </span>
                </div>

                <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">
                  {exp.organization}
                  {exp.location ? ` · ${exp.location}` : ""}
                </p>

                <p className="mt-4 max-w-[66ch] text-sm leading-relaxed text-[var(--ink-muted)]">
                  {exp.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-muted)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {exp.technologies ? (
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
