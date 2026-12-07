import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROFILE } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="border-b border-[var(--border)] py-20 sm:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              title="Engineering across software, research, and physical systems."
              className="mb-0"
            />
          </div>

          <div className="space-y-5 lg:col-span-7">
            {PROFILE.aboutParagraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 32)}
                className="max-w-[68ch] text-base leading-relaxed text-[var(--ink-muted)] sm:text-[1.03rem]"
              >
                {paragraph}
              </p>
            ))}

            <div className="grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-6 sm:grid-cols-3">
              <div>
                <p className="font-mono text-xs text-[var(--ink-muted)]">Institution</p>
                <p className="mt-1 text-sm font-medium text-[var(--ink)]">
                  BRAC University (Graduate)
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-[var(--ink-muted)]">Primary Stack</p>
                <p className="mt-1 text-sm font-medium text-[var(--ink)]">
                  Java · Python · TypeScript
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-[var(--ink-muted)]">Location</p>
                <p className="mt-1 text-sm font-medium text-[var(--ink)]">
                  {PROFILE.location}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
