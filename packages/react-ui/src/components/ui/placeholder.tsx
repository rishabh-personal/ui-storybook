import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Placeholder — Zwing Console design system
 *
 * Image placeholders and empty-state indicators.
 *
 * Variants: product | file | user | apparel
 * Colors  : teal (#0dcaf0 bg, #087990 icon) | cyan (#cff4fc bg, #0aa2c0 icon)
 *           | orange (#ffe5d0 bg, #ca6510 icon)
 *
 * Also exports: EmptyState for use in tables/lists
 */

// ── Design tokens ─────────────────────────────────────────────────────────────
const COLOR = {
  teal:   { bg: "bg-[#0dcaf0]",  icon: "#ffffff" },
  cyan:   { bg: "bg-[#cff4fc]",  icon: "#0aa2c0" },
  orange: { bg: "bg-[#ffe5d0]",  icon: "#ca6510" },
} as const;

// ── ImagePlaceholder ──────────────────────────────────────────────────────────
export interface ImagePlaceholderProps {
  variant?: "product" | "file" | "user" | "apparel";
  color?: keyof typeof COLOR;
  size?: number | string;
  className?: string;
  rounded?: boolean;
}

export function ImagePlaceholder({
  variant = "product",
  color = "teal",
  size = 120,
  className,
  rounded = false,
}: ImagePlaceholderProps) {
  const { bg, icon } = COLOR[color];

  return (
    <div
      className={cn(
        "flex items-center justify-center shrink-0 overflow-hidden",
        bg,
        rounded ? "rounded-full" : "rounded-lg",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <PlaceholderIcon variant={variant} color={icon} size={typeof size === "number" ? size * 0.45 : 40} />
    </div>
  );
}

// ── EmptyState ────────────────────────────────────────────────────────────────
export interface EmptyStateProps {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  icon,
  title = "No results to display",
  description = "Search results will appear here",
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 py-12 px-6 text-center",
        className,
      )}
    >
      <span className="text-[#ced4da]">
        {icon ?? <DefaultEmptyIcon />}
      </span>
      <p className="text-sm font-medium text-[#495057] font-[family-name:var(--font-ibm-plex-sans)]">
        {title}
      </p>
      {description && (
        <p className="text-xs text-[#087990] font-[family-name:var(--font-ibm-plex-sans)]">
          {description}
        </p>
      )}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

// ── Icons ─────────────────────────────────────────────────────────────────────
function PlaceholderIcon({
  variant,
  color,
  size,
}: {
  variant: ImagePlaceholderProps["variant"];
  color: string;
  size: number;
}) {
  if (variant === "file") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z"
          stroke={color}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M14 2v6h6" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M9 13h6M9 17h4" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (variant === "user") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="12" cy="8" r="4" stroke={color} strokeWidth="1.5" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (variant === "apparel") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M9 3H15L18 7L21 5V11H18V21H6V11H3V5L6 7L9 3Z"
          stroke={color}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  // product (box / cube)
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M21 8L12 3L3 8V16L12 21L21 16V8Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M3 8L12 13L21 8M12 13V21" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function DefaultEmptyIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2" />
      <path d="M16 24h16M24 16v16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
