"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * SearchBar — Zwing Console design system
 *
 * Modes: search | scan | search-advanced
 * States: default (grey border) | active (purple border)
 *
 * Design tokens:
 *   Border default : #dee2e6
 *   Border active  : #8540f5 (purple)
 *   Height         : 56px
 *   Border-radius  : 8px
 *   Icon           : #8540f5
 *   Switch text    : #8540f5
 */

export interface SearchBarProps {
  mode?: "search" | "scan";
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onModeChange?: (mode: "search" | "scan") => void;
  placeholder?: string;
  showAutoSwitch?: boolean;
  autoSwitch?: boolean;
  onAutoSwitchChange?: (on: boolean) => void;
  className?: string;
}

export function SearchBar({
  mode: controlledMode = "search",
  value: controlledValue,
  defaultValue = "",
  onChange,
  onModeChange,
  placeholder,
  showAutoSwitch = true,
  className,
}: SearchBarProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const [internalMode, setInternalMode] = React.useState<"search" | "scan">(controlledMode);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const isValueControlled = controlledValue !== undefined;
  const value = isValueControlled ? controlledValue! : internalValue;
  const mode = internalMode;

  const hasValue = value.length > 0;
  const isActive = hasValue;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    if (!isValueControlled) setInternalValue(v);
    onChange?.(v);
  };

  const handleClear = () => {
    if (!isValueControlled) setInternalValue("");
    onChange?.("");
    inputRef.current?.focus();
  };

  const switchMode = () => {
    const next = mode === "search" ? "scan" : "search";
    setInternalMode(next);
    onModeChange?.(next);
  };

  const defaultPlaceholder =
    mode === "scan" ? "Scan product barcode to add" : "Search for product to add";

  return (
    <div
      className={cn(
        "flex items-center h-14 px-4 gap-3 bg-white rounded-lg border transition-colors duration-150",
        isActive ? "border-[#8540f5]" : "border-[#dee2e6]",
        className,
      )}
    >
      {/* Mode icon */}
      <span className="shrink-0 text-[#8540f5]">
        {mode === "scan" ? <BarcodeIcon /> : <SearchIcon />}
      </span>

      {/* Input */}
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={handleChange}
        placeholder={placeholder ?? defaultPlaceholder}
        className={cn(
          "flex-1 min-w-0 bg-transparent border-none outline-none",
          "font-[family-name:var(--font-ibm-plex-sans)] text-sm text-[#212529]",
          "placeholder:text-[#adb5bd]",
        )}
      />

      {/* Clear button */}
      {hasValue && (
        <button
          type="button"
          onClick={handleClear}
          className="shrink-0 text-[#adb5bd] hover:text-[#495057] transition-colors"
          aria-label="Clear"
        >
          <ClearIcon />
        </button>
      )}

      {/* Auto-switch section */}
      {showAutoSwitch && (
        <>
          <div className="h-6 w-px bg-[#dee2e6] shrink-0" />
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-[#495057] font-[family-name:var(--font-ibm-plex-sans)] whitespace-nowrap">
              Scan auto-switch: OFF
            </span>
            <button
              type="button"
              onClick={switchMode}
              className="flex items-center gap-1 text-[#8540f5] hover:text-[#520dc2] transition-colors"
            >
              {mode === "search" ? <BarcodeIcon size={16} /> : <SearchIcon size={16} />}
              <span className="text-xs font-medium font-[family-name:var(--font-ibm-plex-sans)] whitespace-nowrap">
                {mode === "search" ? "Switch to Scan" : "Switch to Search"}
              </span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}

// ── Icons ─────────────────────────────────────────────────────────────────────
function SearchIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden>
      <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function BarcodeIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden>
      <rect x="2" y="4" width="2" height="12" fill="currentColor" />
      <rect x="5.5" y="4" width="1" height="12" fill="currentColor" />
      <rect x="8" y="4" width="2" height="12" fill="currentColor" />
      <rect x="11.5" y="4" width="1" height="12" fill="currentColor" />
      <rect x="14" y="4" width="2" height="12" fill="currentColor" />
      <rect x="17" y="4" width="1" height="12" fill="currentColor" />
    </svg>
  );
}

function ClearIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6 6L12 12M12 6L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
