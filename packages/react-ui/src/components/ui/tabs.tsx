"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Tabs — Zwing Console design system
 *
 * Compound component: <Tabs> > <TabList> > <Tab> + <TabPanel>
 *
 * size    : md | lg
 * variant : default (horizontal underline tabs)
 */

// ── Design tokens ─────────────────────────────────────────────────────────────
// Active   : text #212529, bottom-border #8540f5 (purple)
// Inactive : text #087990 (teal), border transparent
// Hover    : bg #d2f4ea (mint green)
// Count active   : bg #0d6efd (blue), text white
// Count inactive : bg #adb5bd (grey), text white

// ── Context ───────────────────────────────────────────────────────────────────
interface TabsContextValue {
  activeTab: string;
  setActiveTab: (id: string) => void;
  size: "md" | "lg";
}

const TabsContext = React.createContext<TabsContextValue>({
  activeTab: "",
  setActiveTab: () => {},
  size: "md",
});

// ── Tabs (root) ───────────────────────────────────────────────────────────────
export interface TabsProps {
  defaultTab?: string;
  activeTab?: string;
  onTabChange?: (id: string) => void;
  size?: "md" | "lg";
  className?: string;
  children: React.ReactNode;
}

export function Tabs({
  defaultTab,
  activeTab: controlledTab,
  onTabChange,
  size = "md",
  className,
  children,
}: TabsProps) {
  const [internalTab, setInternalTab] = React.useState(defaultTab ?? "");
  const isControlled = controlledTab !== undefined;
  const activeTab = isControlled ? controlledTab! : internalTab;

  const setActiveTab = React.useCallback(
    (id: string) => {
      if (!isControlled) setInternalTab(id);
      onTabChange?.(id);
    },
    [isControlled, onTabChange],
  );

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab, size }}>
      <div className={cn("flex flex-col", className)}>{children}</div>
    </TabsContext.Provider>
  );
}

// ── TabList ───────────────────────────────────────────────────────────────────
export interface TabListProps {
  className?: string;
  children: React.ReactNode;
}

export function TabList({ className, children }: TabListProps) {
  return (
    <div
      role="tablist"
      className={cn(
        "flex items-end border-b border-[#dee2e6]",
        className,
      )}
    >
      {children}
    </div>
  );
}

// ── Tab ───────────────────────────────────────────────────────────────────────
export interface TabProps {
  id: string;
  label?: string;
  count?: number;
  icon?: React.ReactNode;
  showCount?: boolean;
  showIcon?: boolean;
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function Tab({
  id,
  label,
  count,
  icon,
  showCount = false,
  showIcon = false,
  disabled = false,
  className,
  children,
}: TabProps) {
  const { activeTab, setActiveTab, size } = React.useContext(TabsContext);
  const isActive = activeTab === id;

  const paddingCls =
    size === "lg" ? "pt-[12px] pb-[14px] px-1" : "pt-[8px] pb-[10px] px-1";

  return (
    <button
      type="button"
      role="tab"
      id={`tab-${id}`}
      aria-selected={isActive}
      aria-controls={`panel-${id}`}
      disabled={disabled}
      onClick={() => !disabled && setActiveTab(id)}
      className={cn(
        "group inline-flex items-center gap-1 cursor-pointer select-none",
        "border-b-2 transition-colors duration-150 focus:outline-none",
        "font-[family-name:var(--font-ibm-plex-sans)] font-medium text-base leading-6",
        paddingCls,
        // Active / inactive colours
        isActive
          ? "border-[#8540f5] text-[#212529]"
          : "border-transparent text-[#087990] hover:bg-[#d2f4ea] hover:border-[#d2f4ea]",
        disabled && "opacity-40 cursor-not-allowed",
        className,
      )}
    >
      {/* Icon */}
      {showIcon && icon && (
        <span className="shrink-0 size-5 flex items-center justify-center">
          {icon}
        </span>
      )}

      {/* Label */}
      <span>{children ?? label}</span>

      {/* Count badge */}
      {showCount && count !== undefined && (
        <span
          className={cn(
            "inline-flex items-center justify-center px-1 py-0.5",
            "rounded-full text-[11px] font-semibold text-white leading-none",
            isActive ? "bg-[#0d6efd]" : "bg-[#adb5bd]",
          )}
        >
          {count}
        </span>
      )}
    </button>
  );
}

// ── TabPanel ──────────────────────────────────────────────────────────────────
export interface TabPanelProps {
  id: string;
  className?: string;
  children: React.ReactNode;
}

export function TabPanel({ id, className, children }: TabPanelProps) {
  const { activeTab } = React.useContext(TabsContext);
  const isActive = activeTab === id;

  if (!isActive) return null;

  return (
    <div
      role="tabpanel"
      id={`panel-${id}`}
      aria-labelledby={`tab-${id}`}
      className={cn("pt-4", className)}
    >
      {children}
    </div>
  );
}
