"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Dropdown — Zwing Console design system
 *
 * Compound component pattern:
 *   <Dropdown trigger={<Button>}>
 *     <DropdownHeader>Group</DropdownHeader>
 *     <DropdownItem>Option</DropdownItem>
 *     <DropdownItem selected>Selected</DropdownItem>
 *     <DropdownDivider />
 *   </Dropdown>
 */

// ── Design tokens ─────────────────────────────────────────────────────────────
// Header    : text #087990  12px SemiBold  uppercase  tracking 0.6px
// Item      : text #495057  14px Medium  px-3 py-2.5
// Item hover: text #212529  bg #d2f4ea
// Item sel  : text #212529  bg #cff4fc  + checkmark
// Item focus: shadow 0 0 4 4 #6ea8fe
// Divider   : #ced4da  2px
// Badge     : bg #00a2c0  text white

// ── DropdownPanel (inner floating panel) ──────────────────────────────────────
export interface DropdownPanelProps {
  className?: string;
  children: React.ReactNode;
}

export function DropdownPanel({ className, children }: DropdownPanelProps) {
  return (
    <div
      className={cn(
        "min-w-[160px] bg-white rounded-[4px]",
        "border border-[#dee2e6]",
        "shadow-[0_4px_12px_rgba(0,0,0,0.12)]",
        "py-1 overflow-hidden",
        className,
      )}
    >
      {children}
    </div>
  );
}

// ── DropdownHeader ────────────────────────────────────────────────────────────
export interface DropdownHeaderProps {
  className?: string;
  children: React.ReactNode;
}

export function DropdownHeader({ className, children }: DropdownHeaderProps) {
  return (
    <div
      className={cn(
        "px-3 py-2.5",
        "font-[family-name:var(--font-ibm-plex-sans)] font-semibold text-[12px] leading-4",
        "text-[#087990] uppercase tracking-[0.6px]",
        "overflow-hidden text-ellipsis whitespace-nowrap",
        className,
      )}
    >
      {children}
    </div>
  );
}

// ── DropdownDivider ───────────────────────────────────────────────────────────
export function DropdownDivider({ className }: { className?: string }) {
  return <div className={cn("h-[2px] bg-[#ced4da] mx-0", className)} />;
}

// ── DropdownItem ──────────────────────────────────────────────────────────────
export interface DropdownItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  count?: number;
  showCount?: boolean;
  hasSubmenu?: boolean;
}

export function DropdownItem({
  selected,
  count,
  showCount,
  hasSubmenu,
  className,
  children,
  ...props
}: DropdownItemProps) {
  return (
    <button
      type="button"
      className={cn(
        "w-full flex items-center gap-2 px-3 py-2.5 text-left",
        "font-[family-name:var(--font-ibm-plex-sans)] font-medium text-[14px] leading-5",
        "overflow-hidden text-ellipsis whitespace-nowrap",
        "transition-colors duration-100 cursor-pointer",
        "focus:outline-none focus-visible:shadow-[0_0_0_4px_rgba(110,168,254,0.5)]",
        // Selected state
        selected
          ? "bg-[#cff4fc] text-[#212529]"
          : "bg-white text-[#495057] hover:bg-[#d2f4ea] hover:text-[#212529]",
        className,
      )}
      aria-pressed={selected}
      {...props}
    >
      {/* Label */}
      <span className="flex-1 overflow-hidden text-ellipsis whitespace-nowrap">
        {children}
      </span>

      {/* Count badge */}
      {showCount && count !== undefined && (
        <span className="inline-flex items-center justify-center px-1 py-0.5 rounded-full text-[11px] font-semibold text-white bg-[#00a2c0] leading-none shrink-0">
          {count}
        </span>
      )}

      {/* Submenu chevron */}
      {hasSubmenu && !selected && (
        <ChevronRightIcon className="shrink-0 text-current" />
      )}

      {/* Checkmark for selected */}
      {selected && <CheckIcon className="shrink-0 text-[#212529]" />}
    </button>
  );
}

// ── Dropdown (trigger + panel) ────────────────────────────────────────────────
export interface DropdownProps {
  trigger: React.ReactElement;
  align?: "left" | "right";
  className?: string;
  panelClassName?: string;
  children: React.ReactNode;
}

export function Dropdown({
  trigger,
  align = "left",
  className,
  panelClassName,
  children,
}: DropdownProps) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  // Close on outside click
  React.useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  // Close on Escape
  React.useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open]);

  return (
    <div ref={ref} className={cn("relative inline-block", className)}>
      {/* Trigger */}
      {React.cloneElement(trigger, {
        onClick: (e: React.MouseEvent) => {
          e.stopPropagation();
          setOpen((v) => !v);
          trigger.props.onClick?.(e);
        },
        "aria-expanded": open,
        "aria-haspopup": "listbox",
      } as React.HTMLAttributes<HTMLElement>)}

      {/* Panel */}
      {open && (
        <div
          role="listbox"
          className={cn(
            "absolute z-50 mt-1",
            align === "right" ? "right-0" : "left-0",
          )}
        >
          <DropdownPanel className={panelClassName}>{children}</DropdownPanel>
        </div>
      )}
    </div>
  );
}

// ── Icon helpers ──────────────────────────────────────────────────────────────
function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden
      className={className}
    >
      <path
        d="M5 3L9 7L5 11"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden
      className={className}
    >
      <path
        d="M2.5 7L5.5 10L11.5 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
