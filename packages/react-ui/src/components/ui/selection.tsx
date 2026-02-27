"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Selection — Zwing Console design system
 * Includes: Radio, Checkbox, RadioGroup, CheckboxGroup
 *
 * Design tokens:
 *   Unselected border : #adb5bd  hover: #0dcaf0 (cyan)
 *   Selected fill     : #8540f5  (purple)
 *   Disabled          : #ced4da
 *   Focus ring        : #6ea8fe
 *   Text unselected   : #495057 Regular
 *   Text selected     : #212529 Medium
 */

// ── Radio ─────────────────────────────────────────────────────────────────────
export interface RadioProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  size?: "md" | "lg";
  label?: string;
  name?: string;
  value?: string;
  id?: string;
  className?: string;
}

export function Radio({
  checked: controlledChecked,
  defaultChecked = false,
  onChange,
  disabled = false,
  size = "lg",
  label = "Selection option",
  name,
  value,
  id,
  className,
}: RadioProps) {
  const [internalChecked, setInternalChecked] = React.useState(defaultChecked);
  const isControlled = controlledChecked !== undefined;
  const checked = isControlled ? controlledChecked! : internalChecked;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) setInternalChecked(e.target.checked);
    onChange?.(e.target.checked);
  };

  return (
    <label
      className={cn(
        "inline-flex items-center gap-1.5 cursor-pointer select-none",
        disabled && "cursor-not-allowed",
        className,
      )}
    >
      <span className="relative flex shrink-0 size-6 items-center justify-center">
        <input
          type="radio"
          id={id}
          name={name}
          value={value}
          checked={checked}
          disabled={disabled}
          onChange={handleChange}
          className="sr-only peer"
        />
        {/* Outer ring */}
        <span
          className={cn(
            "size-5 rounded-full border-2 transition-colors duration-150 flex items-center justify-center",
            "peer-focus-visible:ring-2 peer-focus-visible:ring-[#6ea8fe] peer-focus-visible:ring-offset-1",
            disabled
              ? "border-[#ced4da] bg-white"
              : checked
              ? "border-[#8540f5] bg-[#8540f5]"
              : "border-[#adb5bd] bg-white hover:border-[#0dcaf0]",
          )}
        >
          {/* Inner dot */}
          {checked && (
            <span className="size-2 rounded-full bg-white" />
          )}
        </span>
      </span>

      {label && (
        <span
          className={cn(
            "font-[family-name:var(--font-ibm-plex-sans)] whitespace-nowrap",
            size === "lg" ? "text-base leading-6" : "text-sm leading-5",
            checked ? "font-medium text-[#212529]" : "font-normal text-[#495057]",
            disabled && "opacity-50",
          )}
        >
          {label}
        </span>
      )}
    </label>
  );
}

// ── RadioGroup ────────────────────────────────────────────────────────────────
export interface RadioGroupProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  name?: string;
  disabled?: boolean;
  size?: "md" | "lg";
  options: Array<{ value: string; label: string; disabled?: boolean }>;
  className?: string;
  itemClassName?: string;
}

export function RadioGroup({
  value: controlledValue,
  defaultValue = "",
  onChange,
  name,
  disabled,
  size = "lg",
  options,
  className,
  itemClassName,
}: RadioGroupProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue! : internalValue;

  const handleChange = (optVal: string) => {
    if (!isControlled) setInternalValue(optVal);
    onChange?.(optVal);
  };

  return (
    <div role="radiogroup" className={cn("flex flex-col gap-2", className)}>
      {options.map((opt) => (
        <Radio
          key={opt.value}
          name={name}
          value={opt.value}
          label={opt.label}
          checked={value === opt.value}
          onChange={() => handleChange(opt.value)}
          disabled={disabled || opt.disabled}
          size={size}
          className={itemClassName}
        />
      ))}
    </div>
  );
}

// ── Checkbox ──────────────────────────────────────────────────────────────────
export interface CheckboxProps {
  checked?: boolean | "indeterminate";
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  size?: "md" | "lg";
  label?: string;
  name?: string;
  value?: string;
  id?: string;
  className?: string;
}

export function Checkbox({
  checked: controlledChecked,
  defaultChecked = false,
  onChange,
  disabled = false,
  size = "lg",
  label = "Selection option",
  name,
  value,
  id,
  className,
}: CheckboxProps) {
  const [internalChecked, setInternalChecked] = React.useState<boolean | "indeterminate">(defaultChecked);
  const isControlled = controlledChecked !== undefined;
  const checked = isControlled ? controlledChecked! : internalChecked;
  const isIndeterminate = checked === "indeterminate";
  const isChecked = checked === true;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.checked;
    if (!isControlled) setInternalChecked(next);
    onChange?.(next);
  };

  return (
    <label
      className={cn(
        "inline-flex items-center gap-1.5 cursor-pointer select-none",
        disabled && "cursor-not-allowed",
        className,
      )}
    >
      <span className="relative flex shrink-0 size-6 items-center justify-center">
        <input
          type="checkbox"
          id={id}
          name={name}
          value={value}
          checked={isChecked || isIndeterminate}
          disabled={disabled}
          onChange={handleChange}
          className="sr-only peer"
        />
        {/* Box */}
        <span
          className={cn(
            "size-5 rounded-[3px] border-2 transition-colors duration-150 flex items-center justify-center",
            "peer-focus-visible:ring-2 peer-focus-visible:ring-[#6ea8fe] peer-focus-visible:ring-offset-1",
            disabled
              ? "border-[#ced4da] bg-white"
              : isChecked || isIndeterminate
              ? "border-[#8540f5] bg-[#8540f5]"
              : "border-[#adb5bd] bg-white hover:border-[#0dcaf0]",
          )}
        >
          {isChecked && <CheckSvg />}
          {isIndeterminate && <MinusSvg />}
        </span>
      </span>

      {label && (
        <span
          className={cn(
            "font-[family-name:var(--font-ibm-plex-sans)] whitespace-nowrap",
            size === "lg" ? "text-base leading-6" : "text-sm leading-5",
            isChecked || isIndeterminate ? "font-medium text-[#212529]" : "font-normal text-[#495057]",
            disabled && "opacity-50",
          )}
        >
          {label}
        </span>
      )}
    </label>
  );
}

// ── CheckboxGroup ─────────────────────────────────────────────────────────────
export interface CheckboxGroupProps {
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  disabled?: boolean;
  size?: "md" | "lg";
  label?: string;
  options: Array<{ value: string; label: string; disabled?: boolean }>;
  className?: string;
}

export function CheckboxGroup({
  value: controlledValue,
  defaultValue = [],
  onChange,
  disabled,
  size = "lg",
  label,
  options,
  className,
}: CheckboxGroupProps) {
  const [internalValue, setInternalValue] = React.useState<string[]>(defaultValue);
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue! : internalValue;

  const toggle = (optVal: string) => {
    const next = value.includes(optVal)
      ? value.filter((v) => v !== optVal)
      : [...value, optVal];
    if (!isControlled) setInternalValue(next);
    onChange?.(next);
  };

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {label && (
        <p className="text-xs font-semibold text-[#087990] uppercase tracking-wide">
          {label}
        </p>
      )}
      {options.map((opt) => (
        <Checkbox
          key={opt.value}
          value={opt.value}
          label={opt.label}
          checked={value.includes(opt.value)}
          onChange={() => toggle(opt.value)}
          disabled={disabled || opt.disabled}
          size={size}
        />
      ))}
    </div>
  );
}

// ── SVG helpers ───────────────────────────────────────────────────────────────
function CheckSvg() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path d="M2 6L5 9L10 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MinusSvg() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path d="M2.5 6H9.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
