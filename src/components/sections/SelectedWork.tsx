import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectGrid } from "@/components/projects/ProjectGrid";

export function SelectedWork() {
  return (
    <section id="work" className="border-b border-[var(--border)] py-20 sm:py-24">
      <Container>
        <SectionHeading
          title="Selected Work"
          description="Six systems spanning consumer product engineering, real-time collaborative infrastructure, computer vision and NLP research, client architecture interfaces, and embedded robotics."
        />
        <ProjectGrid />
      </Container>
    </section>
  );
}
