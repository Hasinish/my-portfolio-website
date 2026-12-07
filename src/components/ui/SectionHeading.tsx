import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id?: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({ id, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-10 max-w-3xl sm:mb-12", className)}>
      <h2
        id={id}
        className="text-balance text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-[68ch] text-pretty text-base leading-relaxed text-[var(--ink-muted)] sm:text-[1.05rem]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
