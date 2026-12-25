import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-mono text-[12px] font-medium uppercase tracking-[0.16em] transition focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--accent)] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "rounded-full bg-[var(--accent)] text-[var(--ink-dark)] hover:bg-[#c5a16a]",
        primaryDark:
          "rounded-full bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] hover:text-[var(--ink-dark)]",
        secondary:
          "rounded-full border border-current bg-transparent hover:bg-[var(--surface)]",
        secondaryDark:
          "rounded-full border border-white/45 bg-[#0a0a0a]/45 text-[var(--paper-dark)] hover:border-white hover:bg-white/10",
        nav: "rounded-[6px] px-3 py-2 text-[11px] hover:bg-black/5",
      },
      size: {
        default: "px-7 py-3.5",
        sm: "px-5 py-2.5 text-[11px]",
        lg: "px-8 py-4",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

/** Editorial button component aligned with shadcn/ui conventions. */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  ),
);
Button.displayName = "Button";
