"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Navigation — Zwing Console design system
 *
 * Components:
 *   Topnav       - top bar with breadcrumb + enterprise select + user avatar
 *   Sidenav      - collapsible left sidebar with icon + label items
 *   SidenavItem  - individual nav item (heading | default | active)
 *
 * Design tokens:
 *   Item default : white bg, #212529 text
 *   Item hover   : #d2f4ea bg (mint green)
 *   Item active  : #ffda6a bg (yellow), #212529 text
 *   Item focus   : box-shadow #6ea8fe
 *   Heading      : 10px SemiBold #495057 uppercase
 *   Icon         : #495057 | active: #212529
 */

// ── Topnav ────────────────────────────────────────────────────────────────────
export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface TopnavProps {
  breadcrumbs?: BreadcrumbItem[];
  enterprise?: string;
  userInitial?: string;
  className?: string;
}

export function Topnav({
  breadcrumbs = [],
  enterprise = "Select Enterprise",
  userInitial = "U",
  className,
}: TopnavProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between px-4 h-14 bg-white border-b border-[#dee2e6]",
        className,
      )}
    >
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1 text-[12px] font-[family-name:var(--font-ibm-plex-sans)]">
        {breadcrumbs.map((crumb, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span className="text-[#adb5bd]">›</span>}
            {crumb.href ? (
              <a href={crumb.href} className="text-[#087990] hover:underline">
                {crumb.label}
              </a>
            ) : (
              <span className="text-[#495057] font-medium">{crumb.label}</span>
            )}
          </React.Fragment>
        ))}
      </nav>

      {/* Right actions */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="flex items-center gap-1 px-2 py-1 text-[12px] text-[#495057] border border-[#dee2e6] rounded hover:border-[#8540f5] transition-colors font-[family-name:var(--font-ibm-plex-sans)]"
        >
          <span>{enterprise}</span>
          <span className="text-[#adb5bd]">▾</span>
        </button>

        {/* User avatar */}
        <span className="size-8 rounded-full bg-[#ffda6a] flex items-center justify-center text-[13px] font-semibold text-[#212529] font-[family-name:var(--font-ibm-plex-sans)] shrink-0">
          {userInitial}
        </span>
      </div>
    </div>
  );
}

// ── SidenavItem ───────────────────────────────────────────────────────────────
export interface SidenavItemProps {
  label: string;
  icon?: React.ReactNode;
  active?: boolean;
  count?: number;
  collapsed?: boolean;
  onClick?: () => void;
  className?: string;
}

export function SidenavItem({
  label,
  icon,
  active,
  count,
  collapsed,
  onClick,
  className,
}: SidenavItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={collapsed ? label : undefined}
      className={cn(
        "group w-full flex items-center gap-2 px-3 py-1.5 rounded-[4px] transition-colors duration-100",
        "focus:outline-none focus-visible:shadow-[0_0_0_3px_rgba(110,168,254,0.5)]",
        "font-[family-name:var(--font-ibm-plex-sans)]",
        active
          ? "bg-[#ffda6a] text-[#212529]"
          : "bg-transparent text-[#212529] hover:bg-[#d2f4ea]",
        collapsed ? "justify-center" : "",
        className,
      )}
    >
      {/* Icon */}
      {icon && (
        <span
          className={cn(
            "shrink-0 size-5 flex items-center justify-center",
            active ? "text-[#212529]" : "text-[#495057] group-hover:text-[#212529]",
          )}
        >
          {icon}
        </span>
      )}

      {/* Label */}
      {!collapsed && (
        <span className="flex-1 text-left text-[12px] font-medium leading-[15px] truncate">
          {label}
        </span>
      )}

      {/* Count badge */}
      {!collapsed && count !== undefined && (
        <span className="shrink-0 min-w-[20px] h-5 px-1 rounded-full bg-[#dc3545] text-white text-[10px] font-semibold flex items-center justify-center">
          {count}
        </span>
      )}
    </button>
  );
}

// ── SidenavHeading ────────────────────────────────────────────────────────────
export function SidenavHeading({
  children,
  collapsed,
  className,
}: {
  children: React.ReactNode;
  collapsed?: boolean;
  className?: string;
}) {
  if (collapsed) return null;
  return (
    <p
      className={cn(
        "px-3 pt-3 pb-1 text-[10px] font-semibold text-[#495057] uppercase tracking-wider",
        "font-[family-name:var(--font-ibm-plex-sans)]",
        className,
      )}
    >
      {children}
    </p>
  );
}

// ── Sidenav ───────────────────────────────────────────────────────────────────
export interface SidenavProps {
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function Sidenav({
  collapsed = false,
  onCollapsedChange,
  header,
  footer,
  children,
  className,
}: SidenavProps) {
  return (
    <div
      className={cn(
        "flex flex-col h-full bg-white border-r border-[#dee2e6] transition-all duration-200",
        collapsed ? "w-[66px]" : "w-[200px]",
        className,
      )}
    >
      {/* Header */}
      {header && (
        <div className="shrink-0 border-b border-[#dee2e6] px-3 py-3">
          {header}
        </div>
      )}

      {/* Menu content */}
      <div className="flex-1 overflow-y-auto py-2 px-2 flex flex-col gap-0.5">
        {children}
      </div>

      {/* Collapse toggle */}
      <div className="shrink-0 border-t border-[#dee2e6] px-2 py-2">
        <button
          type="button"
          onClick={() => onCollapsedChange?.(!collapsed)}
          className={cn(
            "w-full flex items-center gap-2 px-3 py-1.5 rounded text-[#495057]",
            "hover:bg-[#d2f4ea] hover:text-[#212529] transition-colors",
            collapsed ? "justify-center" : "",
          )}
        >
          <span className="shrink-0 size-5 flex items-center justify-center">
            {collapsed ? <ExpandIcon /> : <CollapseIcon />}
          </span>
          {!collapsed && (
            <span className="text-[12px] font-medium font-[family-name:var(--font-ibm-plex-sans)]">
              Collapse
            </span>
          )}
        </button>
      </div>

      {/* Footer */}
      {footer && (
        <div className="shrink-0 border-t border-[#dee2e6] px-2 py-2">
          {footer}
        </div>
      )}
    </div>
  );
}

// ── Icons ─────────────────────────────────────────────────────────────────────
function ExpandIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path d="M7 5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CollapseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path d="M11 5L7 9l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
