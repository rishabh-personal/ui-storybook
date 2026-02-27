import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Progress — Zwing Console design system
 *
 * A labelled progress bar.
 *
 * value       : 0–100 (percentage complete)
 * label       : text shown above the bar
 * description : small teal text shown below the bar
 */

// ── Design tokens ─────────────────────────────────────────────────────────────
// Track bg : rgba(0,0,0,0.1)     (light grey)
// Fill     : #cca906             (gold / amber)
// Label    : #495057  14px Regular   (text/secondary)
// Desc     : #087990  12px Regular   (text/tertiary)

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 0–100 */
  value?: number;
  label?: string;
  description?: string;
}

export function Progress({
  value = 0,
  label,
  description,
  className,
  ...props
}: ProgressProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div
      className={cn("flex flex-col gap-2 w-full", className)}
      {...props}
    >
      {/* Label */}
      {label && (
        <p className="text-sm font-[family-name:var(--font-ibm-plex-sans)] text-[#495057] whitespace-pre-wrap">
          {label}
        </p>
      )}

      {/* Track */}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        className="relative h-[10px] w-full overflow-hidden rounded-full bg-black/10"
      >
        {/* Fill */}
        <div
          className="h-full rounded-full bg-[#cca906] transition-all duration-300"
          style={{ width: `${clamped}%` }}
        />
      </div>

      {/* Description */}
      {description && (
        <p className="text-xs font-[family-name:var(--font-ibm-plex-sans)] text-[#087990] leading-[15px] whitespace-pre-wrap">
          {description}
        </p>
      )}
    </div>
  );
}
