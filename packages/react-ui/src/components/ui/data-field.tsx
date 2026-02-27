"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Data Fields — Zwing Console design system
 *
 * Components:
 *   TextInput    - labeled text input (lg/md/sm, filled/unfilled, error, disabled)
 *   InputStepper - number input with −/+ controls
 *   InputBadge   - select-like with chip badges inside
 *   DisplayField - read-only label + value (text, badges, status, link, empty)
 *   DataLink     - inline link (static/default/hover/focus/disabled, lg/md/sm)
 *
 * Design tokens:
 *   label          : #495057  12px Medium
 *   required (*)   : #dc3545
 *   placeholder    : #adb5bd
 *   bg unfilled    : white
 *   bg filled      : #f8f9fa
 *   border default : #adb5bd
 *   border active  : #8540f5 (purple)
 *   border error   : #dc3545
 *   border disabled: #e9ecef
 *   focus ring     : 0 0 0 4px rgba(110,168,254,0.4)
 *   error text     : #dc3545  12px Regular
 *   link text      : #6610f2  hover: #520dc2
 *   disabled text  : #ced4da
 */

// ── Design tokens ──────────────────────────────────────────────────────────────
const INPUT_SIZES = {
  lg: {
    field:   "h-11 px-3 text-sm",
    label:   "text-[11px] leading-4",
    icon:    "size-4",
  },
  md: {
    field:   "h-10 px-3 text-sm",
    label:   "text-[11px] leading-4",
    icon:    "size-4",
  },
  sm: {
    field:   "h-7 px-2 text-xs",
    label:   "text-[10px] leading-3.5",
    icon:    "size-3.5",
  },
} as const;

// ── TextInput ──────────────────────────────────────────────────────────────────
export interface TextInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  required?: boolean;
  error?: string;
  size?: keyof typeof INPUT_SIZES;
  filled?: boolean;
  icon?: React.ReactNode;
  className?: string;
  inputClassName?: string;
}

export function TextInput({
  label,
  required,
  error,
  size = "md",
  filled = false,
  icon,
  className,
  inputClassName,
  disabled,
  id,
  ...props
}: TextInputProps) {
  const inputId = id ?? React.useId();
  const sz = INPUT_SIZES[size];

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {label && (
        <label
          htmlFor={inputId}
          className={cn(
            "font-[family-name:var(--font-ibm-plex-sans)] font-medium text-[#495057]",
            sz.label,
          )}
        >
          {label}
          {required && <span className="text-[#dc3545] ml-0.5">*</span>}
        </label>
      )}

      <div className="relative flex items-center">
        <input
          id={inputId}
          disabled={disabled}
          className={cn(
            "w-full rounded-[4px] border outline-none transition-colors duration-150",
            "font-[family-name:var(--font-ibm-plex-sans)] text-[#212529]",
            "placeholder:text-[#adb5bd]",
            sz.field,
            // bg
            filled ? "bg-[#f8f9fa]" : "bg-white",
            // border state
            disabled
              ? "border-[#e9ecef] text-[#ced4da] cursor-not-allowed"
              : error
              ? "border-[#dc3545] focus:border-[#dc3545] focus:shadow-[0_0_0_4px_rgba(220,53,69,0.2)]"
              : "border-[#adb5bd] focus:border-[#8540f5] focus:shadow-[0_0_0_4px_rgba(110,168,254,0.4)]",
            // padding right when icon present
            icon ? "pr-8" : "",
            inputClassName,
          )}
          {...props}
        />
        {icon && (
          <span
            className={cn(
              "absolute right-2.5 shrink-0 text-[#adb5bd] pointer-events-none",
              sz.icon,
            )}
          >
            {icon}
          </span>
        )}
      </div>

      {error && (
        <p className="text-[11px] font-[family-name:var(--font-ibm-plex-sans)] text-[#dc3545]">
          {error}
        </p>
      )}
    </div>
  );
}

// ── InputStepper ──────────────────────────────────────────────────────────────
export interface InputStepperProps {
  label?: string;
  required?: boolean;
  error?: string;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
  disabled?: boolean;
  size?: "md" | "sm";
  className?: string;
}

export function InputStepper({
  label,
  required,
  error,
  value: controlledValue,
  defaultValue = 0,
  min = 0,
  max = 9999,
  step = 1,
  onChange,
  disabled = false,
  size = "md",
  className,
}: InputStepperProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue! : internalValue;

  const update = (next: number) => {
    const clamped = Math.max(min, Math.min(max, next));
    if (!isControlled) setInternalValue(clamped);
    onChange?.(clamped);
  };

  const fieldH = size === "sm" ? "h-7" : "h-10";
  const textSz = size === "sm" ? "text-xs" : "text-sm";

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {label && (
        <span className="text-[11px] font-medium text-[#495057] font-[family-name:var(--font-ibm-plex-sans)]">
          {label}
          {required && <span className="text-[#dc3545] ml-0.5">*</span>}
        </span>
      )}

      <div
        className={cn(
          "flex items-center rounded-[4px] border overflow-hidden",
          fieldH,
          disabled
            ? "border-[#e9ecef] bg-white"
            : error
            ? "border-[#dc3545] focus-within:shadow-[0_0_0_4px_rgba(220,53,69,0.2)]"
            : "border-[#adb5bd] focus-within:border-[#8540f5] focus-within:shadow-[0_0_0_4px_rgba(110,168,254,0.4)]",
        )}
      >
        <button
          type="button"
          onClick={() => update(value - step)}
          disabled={disabled || value <= min}
          aria-label="Decrease"
          className={cn(
            "flex-shrink-0 flex items-center justify-center px-2 h-full border-r border-inherit",
            "text-[#495057] hover:bg-[#f8f9fa] transition-colors",
            "disabled:text-[#ced4da] disabled:cursor-not-allowed",
            textSz,
          )}
        >
          −
        </button>
        <input
          type="number"
          value={value}
          disabled={disabled}
          onChange={(e) => update(Number(e.target.value))}
          className={cn(
            "flex-1 min-w-0 text-center bg-transparent outline-none border-none",
            "font-[family-name:var(--font-ibm-plex-sans)] text-[#212529]",
            "disabled:text-[#ced4da]",
            textSz,
            // Hide number spinners
            "[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
          )}
        />
        <button
          type="button"
          onClick={() => update(value + step)}
          disabled={disabled || value >= max}
          aria-label="Increase"
          className={cn(
            "flex-shrink-0 flex items-center justify-center px-2 h-full border-l border-inherit",
            "text-[#495057] hover:bg-[#f8f9fa] transition-colors",
            "disabled:text-[#ced4da] disabled:cursor-not-allowed",
            textSz,
          )}
        >
          +
        </button>
      </div>

      {error && (
        <p className="text-[11px] text-[#dc3545] font-[family-name:var(--font-ibm-plex-sans)]">
          {error}
        </p>
      )}
    </div>
  );
}

// ── DisplayField ───────────────────────────────────────────────────────────────
export interface DisplayFieldProps {
  label: string;
  value?: React.ReactNode;
  size?: "lg" | "md";
  className?: string;
}

export function DisplayField({
  label,
  value,
  size = "md",
  className,
}: DisplayFieldProps) {
  const isEmpty = value === undefined || value === null || value === "";

  return (
    <div className={cn("flex flex-col gap-0.5", className)}>
      <p
        className={cn(
          "font-[family-name:var(--font-ibm-plex-sans)] font-medium text-[#495057]",
          size === "lg" ? "text-[11px] leading-4" : "text-[10px] leading-3.5",
        )}
      >
        {label}
      </p>
      {isEmpty ? (
        <p
          className={cn(
            "font-[family-name:var(--font-ibm-plex-sans)] text-[#adb5bd]",
            size === "lg" ? "text-sm leading-5" : "text-xs leading-4",
          )}
        >
          —
        </p>
      ) : (
        <div
          className={cn(
            "font-[family-name:var(--font-ibm-plex-sans)] text-[#212529]",
            size === "lg" ? "text-sm leading-5" : "text-xs leading-4",
          )}
        >
          {value}
        </div>
      )}
    </div>
  );
}

// ── DataLink ──────────────────────────────────────────────────────────────────
export interface DataLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "children"> {
  children: React.ReactNode;
  size?: "lg" | "md" | "sm";
  disabled?: boolean;
}

export function DataLink({
  children,
  size = "md",
  disabled = false,
  className,
  onClick,
  ...props
}: DataLinkProps) {
  const textSize = {
    lg: "text-sm leading-6",
    md: "text-[13px] leading-5",
    sm: "text-xs leading-4",
  }[size];

  if (disabled) {
    return (
      <span
        className={cn(
          "font-[family-name:var(--font-ibm-plex-sans)] font-medium text-[#ced4da] cursor-not-allowed",
          textSize,
          className,
        )}
      >
        {children}
      </span>
    );
  }

  return (
    <a
      onClick={onClick}
      className={cn(
        "font-[family-name:var(--font-ibm-plex-sans)] font-medium text-[#6610f2]",
        "hover:text-[#520dc2] hover:underline",
        "focus-visible:outline-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#6ea8fe]",
        "transition-colors",
        textSize,
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
