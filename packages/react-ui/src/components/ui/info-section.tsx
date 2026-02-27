import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * InfoSection — Zwing Console design system
 *
 * variant: info (cyan) | success (green) | danger (pink-red)
 *
 * Design tokens:
 *   info    : bg #67f2ff  icon/label #17a2b8
 *   success : bg #d1f5c0  icon/label #28a745
 *   danger  : bg #f8d7da  icon/label #dc3545
 *   desc    : #212529 12px Regular
 *   link    : #6610f2 12px Medium
 */

const VARIANTS = {
  info: {
    bg: "bg-[#cff4fc]",
    icon: "text-[#17a2b8]",
    label: "text-[#17a2b8]",
  },
  success: {
    bg: "bg-[#d1f5c0]",
    icon: "text-[#28a745]",
    label: "text-[#28a745]",
  },
  danger: {
    bg: "bg-[#f8d7da]",
    icon: "text-[#dc3545]",
    label: "text-[#dc3545]",
  },
} as const;

export interface InfoSectionProps {
  variant?: keyof typeof VARIANTS;
  label?: string;
  description?: string;
  linkText?: string;
  href?: string;
  showLink?: boolean;
  className?: string;
}

export function InfoSection({
  variant = "info",
  label = "Heading",
  description = "Description goes here for additional information",
  linkText = "Link to somewhere",
  href = "#",
  showLink = true,
  className,
}: InfoSectionProps) {
  const cfg = VARIANTS[variant];

  return (
    <div
      className={cn(
        "flex gap-2 items-start px-3 py-2 rounded-[4px]",
        cfg.bg,
        className,
      )}
    >
      {/* Icon */}
      <span className={cn("shrink-0 mt-0.5", cfg.icon)}>
        <VariantIcon variant={variant} />
      </span>

      {/* Body */}
      <div className="flex-1 min-w-0 pr-2 flex flex-col gap-1">
        {label && (
          <p
            className={cn(
              "font-[family-name:var(--font-ibm-plex-sans)] font-medium text-[14px] leading-5",
              cfg.label,
            )}
          >
            {label}
          </p>
        )}
        {description && (
          <p className="font-[family-name:var(--font-ibm-plex-sans)] font-normal text-[12px] leading-[18px] text-[#212529] whitespace-pre-wrap">
            {description}
          </p>
        )}
        {showLink && (
          <a
            href={href}
            className="font-[family-name:var(--font-ibm-plex-sans)] font-medium text-[12px] leading-4 text-[#6610f2] hover:underline"
          >
            {linkText}
          </a>
        )}
      </div>
    </div>
  );
}

// ── Icons ─────────────────────────────────────────────────────────────────────
function VariantIcon({ variant }: { variant: keyof typeof VARIANTS }) {
  if (variant === "success") {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6.5 10L9 12.5L13.5 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (variant === "danger") {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
        <path d="M10 2.5L2 17.5h16L10 2.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M10 8.5v4M10 14.5h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  // info
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
      <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 9v5M10 6.5h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
