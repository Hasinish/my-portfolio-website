import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  external?: boolean;
  className?: string;
  ariaLabel?: string;
}

const variantStyles: Record<NonNullable<ButtonLinkProps["variant"]>, string> = {
  primary:
    "bg-[var(--ink)] text-[var(--bg)] hover:bg-[#ffffff] border border-transparent",
  secondary:
    "bg-[var(--surface)] text-[var(--ink)] border border-[var(--border-strong)] hover:border-[var(--accent-secondary)] hover:bg-[var(--surface-elevated)]",
  ghost:
    "bg-transparent text-[var(--ink-muted)] border border-[var(--border)] hover:text-[var(--ink)] hover:border-[var(--border-strong)]",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className,
  ariaLabel,
}: ButtonLinkProps) {
  const baseClass = cn(
    "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium tracking-[-0.01em] transition-colors duration-200",
    variantStyles[variant],
    className
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={baseClass}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} aria-label={ariaLabel} className={baseClass}>
      {children}
    </Link>
  );
}
