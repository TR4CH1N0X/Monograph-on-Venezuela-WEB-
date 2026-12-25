"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { trackUmamiEvent } from "@/lib/umami";

type CTAButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "primaryDark" | "secondaryDark";
  umamiEvent?: string;
  umamiData?: Record<string, string | number>;
  className?: string;
};

/** Pill-shaped (100px radius) editorial CTA link with optional Umami event tracking. */
export default function CTAButton({
  href,
  children,
  variant = "primary",
  umamiEvent,
  umamiData,
  className,
}: CTAButtonProps) {
  const variantStyles: Record<NonNullable<CTAButtonProps["variant"]>, string> = {
    primary:
      "bg-[var(--accent)] text-[var(--ink-dark)] border border-[var(--accent)] hover:bg-[#c5a16a]",
    secondary:
      "bg-transparent text-[var(--ink)] border border-[var(--ink)] hover:bg-[var(--surface)]",
    primaryDark:
      "bg-[var(--ink)] text-[var(--paper)] border border-[var(--ink)] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-[var(--ink-dark)]",
    secondaryDark:
      "bg-[#0a0a0a]/45 text-[var(--paper-dark)] border border-white/45 hover:border-white hover:bg-white/10",
  };

  return (
    <Link
      href={href}
      onClick={() => {
        if (umamiEvent) trackUmamiEvent(umamiEvent, umamiData);
      }}
      className={cn(
        "inline-flex items-center justify-center rounded-full px-7 py-3.5 font-mono text-[12px] font-semibold uppercase tracking-[0.16em] no-underline transition",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}
