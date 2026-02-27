import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Cards — Zwing Console design system
 *
 * Components:
 *   AppCard   - icon + name + description + optional badge
 *   DataCard  - metric display: label + large number + trend + transactions
 *
 * Design tokens:
 *   Card bg     : white
 *   Card border : #dee2e6, rounded-lg
 *   Card shadow : shadow-sm (2px 4px 8px rgba(0,0,0,0.08))
 *   AppCard icon bg : #0dcaf0 (cyan) or other
 *   DataCard value  : 28px SemiBold #212529
 *   Trend up        : #28a745 (green)
 *   Trend down      : #dc3545 (red)
 *   Transactions    : 12px #087990 (teal)
 */

// ── AppCard ───────────────────────────────────────────────────────────────────
export interface AppCardProps {
  name: string;
  description?: string;
  icon?: React.ReactNode;
  iconBg?: string;
  badge?: React.ReactNode;
  action?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function AppCard({
  name,
  description,
  icon,
  iconBg = "bg-[#0dcaf0]",
  badge,
  action,
  onClick,
  className,
}: AppCardProps) {
  return (
    <div
      className={cn(
        "relative flex gap-3 p-4 bg-white rounded-lg border border-[#dee2e6]",
        "shadow-[0_2px_8px_rgba(0,0,0,0.06)]",
        onClick && "cursor-pointer hover:border-[#8540f5] hover:shadow-[0_2px_12px_rgba(133,64,245,0.12)] transition-all",
        className,
      )}
      onClick={onClick}
    >
      {/* Icon */}
      <span
        className={cn(
          "shrink-0 size-10 rounded-full flex items-center justify-center",
          iconBg,
        )}
      >
        {icon ?? <DefaultAppIcon />}
      </span>

      {/* Body */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className="text-[15px] font-medium text-[#212529] font-[family-name:var(--font-ibm-plex-sans)] leading-5">
            {name}
          </p>
          {badge && <span className="shrink-0">{badge}</span>}
        </div>
        {description && (
          <p className="text-[13px] text-[#495057] leading-[18px] mt-0.5 line-clamp-3 font-[family-name:var(--font-ibm-plex-sans)]">
            {description}
          </p>
        )}
        {action && <div className="mt-2">{action}</div>}
      </div>
    </div>
  );
}

// ── DataCard ──────────────────────────────────────────────────────────────────
export interface DataCardProps {
  label: string;
  value: string | number;
  trend?: number; // positive = up (green), negative = down (red)
  transactions?: number | string;
  className?: string;
  onClick?: () => void;
}

export function DataCard({
  label,
  value,
  trend,
  transactions,
  className,
  onClick,
}: DataCardProps) {
  const isUp = trend !== undefined && trend >= 0;
  const isDown = trend !== undefined && trend < 0;

  return (
    <div
      className={cn(
        "p-4 bg-white rounded-lg border border-[#dee2e6]",
        "shadow-[0_2px_8px_rgba(0,0,0,0.06)]",
        onClick && "cursor-pointer hover:border-[#8540f5] transition-colors",
        className,
      )}
      onClick={onClick}
    >
      {/* Top row: label + trend */}
      <div className="flex items-center justify-between gap-2 mb-1">
        <p className="text-[12px] text-[#495057] font-[family-name:var(--font-ibm-plex-sans)]">
          {label}
        </p>
        {trend !== undefined && (
          <span
            className={cn(
              "text-[12px] font-medium font-[family-name:var(--font-ibm-plex-sans)] flex items-center gap-0.5",
              isUp && "text-[#28a745]",
              isDown && "text-[#dc3545]",
            )}
          >
            {isUp ? "▲" : "▼"} {Math.abs(trend)}%
          </span>
        )}
      </div>

      {/* Value */}
      <p className="text-[28px] font-semibold text-[#212529] leading-none font-[family-name:var(--font-ibm-plex-sans)]">
        {value}
      </p>

      {/* Transactions */}
      {transactions !== undefined && (
        <p className="text-[12px] text-[#087990] mt-1 font-[family-name:var(--font-ibm-plex-sans)]">
          {transactions} transactions
        </p>
      )}
    </div>
  );
}

// ── AttachmentCard ────────────────────────────────────────────────────────────
export interface AttachmentCardProps {
  name: string;
  size?: string;
  thumbnail?: string;
  onClick?: () => void;
  className?: string;
}

export function AttachmentCard({ name, size, thumbnail, onClick, className }: AttachmentCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-lg border border-[#dee2e6] cursor-pointer",
        "hover:border-[#8540f5] transition-colors",
        className,
      )}
      onClick={onClick}
    >
      {/* Thumbnail */}
      <div className="aspect-square bg-[#e9ecef] flex items-center justify-center">
        {thumbnail ? (
          <img src={thumbnail} alt={name} className="size-full object-cover" />
        ) : (
          <span className="text-[#adb5bd]">
            <ThumbnailIcon />
          </span>
        )}
      </div>
      {/* Name + size */}
      <div className="px-2 py-1.5">
        <p className="text-[12px] font-medium text-[#212529] truncate font-[family-name:var(--font-ibm-plex-sans)]">
          {name}
        </p>
        {size && (
          <p className="text-[11px] text-[#6c757d] font-[family-name:var(--font-ibm-plex-sans)]">
            {size}
          </p>
        )}
      </div>
    </div>
  );
}

// ── Icons ─────────────────────────────────────────────────────────────────────
function DefaultAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
      <rect x="2" y="2" width="7" height="7" rx="1" fill="white" />
      <rect x="11" y="2" width="7" height="7" rx="1" fill="white" />
      <rect x="2" y="11" width="7" height="7" rx="1" fill="white" />
      <rect x="11" y="11" width="7" height="7" rx="1" fill="white" />
    </svg>
  );
}

function ThumbnailIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden>
      <rect x="6" y="6" width="28" height="28" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="15" cy="15" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6 26l9-8 6 6 4-4 9 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
