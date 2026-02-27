"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Button — Zwing Console design system
 *
 * Variants  : primary | primary-subdued | secondary | tertiary | danger | accent
 * Sizes     : sm (h-7) | md (h-8) | lg (h-10)
 * States    : default | hover | active/pressed | disabled | focus-visible
 */
const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-1.5 whitespace-nowrap",
    "rounded-[4px] font-semibold transition-colors select-none",
    "font-[family-name:var(--font-ibm-plex-sans)]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    "focus-visible:ring-[var(--focus-ring)]",
    "disabled:pointer-events-none disabled:cursor-not-allowed",
    "disabled:bg-[var(--btn-primary-bg-disabled)] disabled:text-[var(--btn-primary-text-disabled)]",
  ],
  {
    variants: {
      variant: {
        // Purple — main CTA
        primary: [
          "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]",
          "hover:bg-[var(--btn-primary-bg-hover)]",
          "active:bg-[var(--btn-primary-bg-pressed)]",
        ],
        // Teal — subdued primary
        "primary-subdued": [
          "bg-[var(--btn-subdued-bg)] text-[var(--btn-primary-text)]",
          "hover:bg-[var(--btn-subdued-bg-hover)]",
          "active:bg-[var(--btn-subdued-bg-pressed)]",
        ],
        // Outline + purple text
        secondary: [
          "bg-[var(--btn-secondary-bg)] text-[var(--btn-secondary-text)]",
          "border border-[var(--btn-secondary-text)]",
          "hover:bg-[var(--btn-secondary-bg-hover)]",
          "active:bg-[var(--btn-secondary-bg-pressed)]",
          "disabled:border-[var(--btn-primary-text-disabled)]",
        ],
        // Ghost
        tertiary: [
          "bg-[var(--btn-tertiary-bg)] text-[var(--text-secondary)]",
          "hover:bg-[var(--btn-tertiary-bg-hover)]",
          "active:bg-[var(--btn-tertiary-bg-pressed)]",
          "disabled:bg-transparent",
        ],
        // Red / destructive
        danger: [
          "bg-[var(--btn-danger-bg)] text-[var(--btn-primary-text)]",
          "hover:bg-[var(--btn-danger-bg-hover)]",
          "active:bg-[var(--btn-danger-bg-pressed)]",
        ],
        // Yellow
        accent: [
          "bg-[var(--btn-accent-bg)] text-[var(--btn-accent-text)]",
          "hover:bg-[var(--btn-accent-bg-hover)]",
          "active:bg-[var(--btn-accent-bg-pressed)]",
          "disabled:text-[var(--btn-primary-text-disabled)]",
        ],
      },
      size: {
        sm: "h-7 px-2.5 text-sm leading-5",
        md: "h-8 px-3 text-sm leading-6",
        lg: "h-10 px-3 text-base leading-6",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "lg",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
