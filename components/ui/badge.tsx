import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center font-mono text-[10px] font-medium uppercase tracking-[0.16em] px-2.5 py-1",
  {
    variants: {
      variant: {
        default: "bg-[var(--ink)] text-[var(--paper)]",
        accent: "bg-[var(--accent)] text-[var(--ink-dark)]",
        outline: "border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]",
        darkOutline: "border border-white/25 bg-black/65 text-[var(--paper-dark)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

/** Monospace metadata badge for editorial status and volume tags. */
export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, className }))} {...props} />;
}
