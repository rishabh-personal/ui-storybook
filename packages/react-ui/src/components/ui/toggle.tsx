"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Toggle / Switch — Zwing Console design system
 *
 * size     : sm (24×16 track) | md (30×20 track) | lg (36×24 track)
 * checked  : controlled or uncontrolled boolean
 * disabled : mutes colors, prevents interaction
 * showLabel: show labelOn/labelOff text next to track
 */

// ── Design tokens ─────────────────────────────────────────────────────────────
// Off  track: #0dcaf0 (cyan),   hover: #00a2c0,  active: #087990
// On   track: #8540f5 (purple), hover: #520dc2,  active: #3d0a91
// Disabled  : #ced4da (grey)
// Thumb     : #ffffff
// Focus ring: #6ea8fe (drop shadow spread 4)

// ── Size config ───────────────────────────────────────────────────────────────
const SIZE = {
  sm: {
    track: "w-6 h-4",
    thumb: "w-[10px] h-[10px] top-[3px]",
    thumbOff: "left-[3px]",
    thumbOn: "left-[11px]",    // 24 - 10 - 3 = 11
    gap: "gap-1",
    text: "text-xs leading-4",
  },
  md: {
    track: "w-[30px] h-5",
    thumb: "w-[14px] h-[14px] top-[3px]",
    thumbOff: "left-[3px]",
    thumbOn: "left-[13px]",    // 30 - 14 - 3 = 13
    gap: "gap-1.5",
    text: "text-sm leading-5",
  },
  lg: {
    track: "w-9 h-6",
    thumb: "w-[18px] h-[18px] top-[3px]",
    thumbOff: "left-[3px]",
    thumbOn: "left-[15px]",    // 36 - 18 - 3 = 15
    gap: "gap-2",
    text: "text-base leading-6",
  },
} as const;

// ── Props ─────────────────────────────────────────────────────────────────────
export interface ToggleProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  /** Text shown when toggle is off */
  labelOff?: string;
  /** Text shown when toggle is on */
  labelOn?: string;
  showLabel?: boolean;
  className?: string;
  id?: string;
}

// ── Component ─────────────────────────────────────────────────────────────────
export function Toggle({
  checked: controlledChecked,
  defaultChecked = false,
  onCheckedChange,
  disabled = false,
  size = "lg",
  labelOff = "Toggle Off",
  labelOn = "Toggle On",
  showLabel = true,
  className,
  id,
}: ToggleProps) {
  const [internalChecked, setInternalChecked] = React.useState(defaultChecked);
  const isControlled = controlledChecked !== undefined;
  const checked = isControlled ? controlledChecked! : internalChecked;

  const handleClick = () => {
    if (disabled) return;
    const next = !checked;
    if (!isControlled) setInternalChecked(next);
    onCheckedChange?.(next);
  };

  const s = SIZE[size];

  return (
    <button
      type="button"
      id={id}
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={handleClick}
      className={cn(
        "group inline-flex items-center cursor-pointer select-none",
        "focus:outline-none",
        "disabled:cursor-not-allowed",
        s.gap,
        className,
      )}
    >
      {/* ── Track ─────────────────────────────────────────────────────────── */}
      <span
        aria-hidden
        className={cn(
          "relative inline-block rounded-full shrink-0 transition-colors duration-150",
          s.track,
          // Track colours
          disabled
            ? "bg-[#ced4da]"
            : checked
            ? "bg-[#8540f5] group-hover:bg-[#520dc2] group-active:bg-[#3d0a91]"
            : "bg-[#0dcaf0] group-hover:bg-[#00a2c0] group-active:bg-[#087990]",
          // Focus ring around the track
          "group-focus-visible:ring-2 group-focus-visible:ring-[#6ea8fe] group-focus-visible:ring-offset-1",
        )}
      >
        {/* ── Thumb ─────────────────────────────────────────────────────────── */}
        <span
          className={cn(
            "absolute rounded-full bg-white shadow-sm transition-all duration-150",
            s.thumb,
            checked ? s.thumbOn : s.thumbOff,
          )}
        />
      </span>

      {/* ── Label ─────────────────────────────────────────────────────────── */}
      {showLabel && (
        <span
          className={cn(
            "font-[family-name:var(--font-ibm-plex-sans)] whitespace-nowrap",
            s.text,
            checked ? "font-medium text-[#212529]" : "font-normal text-[#495057]",
            disabled && "opacity-50",
          )}
        >
          {checked ? labelOn : labelOff}
        </span>
      )}
    </button>
  );
}
