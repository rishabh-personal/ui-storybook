"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Badge / Chip — Zwing Console design system
 *
 * variant  : label | label-alt | filter | selection | selection-active
 * color    : grey | teal | cyan | blue | green | indigo | purple | pink | orange | red | yellow
 * size     : sm (h-5) | md (h-6) | lg (h-7)
 */

// ── Label (light pill) ───────────────────────────────────────────────────────
const LABEL_COLORS = {
  grey:   "bg-[#e9ecef] text-[#495057]",
  teal:   "bg-[#79dfc1] text-[#13795b]",
  cyan:   "bg-[#6edff6] text-[#087990]",
  blue:   "bg-[#9ec5fe] text-[#0a58ca]",
  green:  "bg-[#75b798] text-[#0f5132]",
  indigo: "bg-[#c29ffa] text-[#520dc2]",
  purple: "bg-[#a98eda] text-[#6f42c1]",
  pink:   "bg-[#efadce] text-[#d63384]",
  orange: "bg-[#feb272] text-[#984c0c]",
  red:    "bg-[#ea868f] text-[#842029]",
  yellow: "bg-[#ffda6a] text-[#664d03]",
} as const;

// ── Label-alt (solid pill) ───────────────────────────────────────────────────
const LABEL_ALT_COLORS = {
  grey:   "bg-[#495057] text-white",
  teal:   "bg-[#13795b] text-white",
  cyan:   "bg-[#00a2c0] text-white",
  blue:   "bg-[#0d6efd] text-white",
  green:  "bg-[#198754] text-white",
  indigo: "bg-[#520dc2] text-white",
  purple: "bg-[#6f42c1] text-white",
  pink:   "bg-[#d63384] text-white",
  orange: "bg-[#fd7e14] text-white",
  red:    "bg-[#dc3545] text-white",
  yellow: "bg-[#ffcd39] text-[#664d03]",
} as const;

export type BadgeColor = keyof typeof LABEL_COLORS;

// ── Size classes ─────────────────────────────────────────────────────────────
const sizeClasses = {
  sm: "h-5 px-2 text-[11px] gap-1",
  md: "h-6 px-2.5 text-xs gap-1",
  lg: "h-7 px-3 text-sm gap-1.5",
} as const;

// ── Base classes shared across all variants ───────────────────────────────────
const BASE =
  "inline-flex items-center rounded-full font-medium font-[family-name:var(--font-ibm-plex-sans)] transition-colors select-none";

// ── Props ─────────────────────────────────────────────────────────────────────
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "label" | "label-alt" | "filter" | "selection" | "selection-active";
  color?: BadgeColor;
  size?: "sm" | "md" | "lg";
  /** Filter / selection chips: called when the × is clicked */
  onRemove?: () => void;
}

export function Badge({
  variant = "label",
  color = "grey",
  size = "md",
  onRemove,
  className,
  children,
  ...props
}: BadgeProps) {
  const sz = sizeClasses[size];

  // ── Label (light) ──────────────────────────────────────────────────────────
  if (variant === "label") {
    return (
      <span className={cn(BASE, sz, LABEL_COLORS[color], className)} {...props}>
        {children}
      </span>
    );
  }

  // ── Label-alt (solid) ─────────────────────────────────────────────────────
  if (variant === "label-alt") {
    return (
      <span className={cn(BASE, sz, LABEL_ALT_COLORS[color], className)} {...props}>
        {children}
      </span>
    );
  }

  // ── Filter chip (dismissible, teal/cyan colour) ───────────────────────────
  if (variant === "filter") {
    const isTeal = color === "teal";
    const colors = isTeal
      ? "bg-[#a6e9d5] text-[#0d503c] border border-[#4dd4ac] hover:bg-[#79dfc1]"
      : "bg-[#9eeaf9] text-[#055160] border border-[#3dd5f3] hover:bg-[#6edff6]";

    return (
      <span className={cn(BASE, sz, colors, "cursor-default", className)} {...props}>
        <FilterIcon size={size} />
        {children}
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="ml-0.5 rounded-full hover:opacity-70 focus:outline-none"
            aria-label="Remove"
          >
            <XIcon size={size} />
          </button>
        )}
      </span>
    );
  }

  // ── Selection chip ────────────────────────────────────────────────────────
  if (variant === "selection") {
    return (
      <span
        className={cn(
          BASE, sz,
          "bg-transparent text-[#087990] border border-[#3dd5f3]",
          "hover:bg-[#9eeaf9] cursor-pointer",
          className
        )}
        {...props}
      >
        <FilterIcon size={size} />
        {children}
      </span>
    );
  }

  // ── Selection-active chip ─────────────────────────────────────────────────
  if (variant === "selection-active") {
    return (
      <span
        className={cn(
          BASE, sz,
          "bg-[#520dc2] text-white border border-[#520dc2]",
          "hover:bg-[#3d0a91] cursor-pointer",
          className
        )}
        {...props}
      >
        <CheckIcon size={size} />
        {children}
      </span>
    );
  }

  return null;
}

// ── Icon helpers ──────────────────────────────────────────────────────────────
function FilterIcon({ size }: { size: "sm" | "md" | "lg" }) {
  const px = size === "lg" ? 14 : 12;
  return (
    <svg width={px} height={px} viewBox="0 0 12 12" fill="none" aria-hidden>
      <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function CheckIcon({ size }: { size: "sm" | "md" | "lg" }) {
  const px = size === "lg" ? 14 : 12;
  return (
    <svg width={px} height={px} viewBox="0 0 12 12" fill="none" aria-hidden>
      <path d="M2.5 6L5 8.5L9.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function XIcon({ size }: { size: "sm" | "md" | "lg" }) {
  const px = size === "lg" ? 14 : 12;
  return (
    <svg width={px} height={px} viewBox="0 0 12 12" fill="none" aria-hidden>
      <path d="M3 3L9 9M9 3L3 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// Legacy export for backward compat with existing stories/gallery
export const badgeVariants = cva(
  "inline-flex items-center rounded-full font-medium transition-colors",
  {
    variants: {
      variant: {
        default:     "bg-[#e9ecef] text-[#495057]",
        secondary:   "bg-[#6edff6] text-[#087990]",
        destructive: "bg-[#ea868f] text-[#842029]",
        outline:     "border border-[#dee2e6] text-[#495057]",
      },
    },
    defaultVariants: { variant: "default" },
  }
);
