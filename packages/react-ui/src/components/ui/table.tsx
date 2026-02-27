import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Table — Zwing Console design system
 *
 * Semantic HTML table with Zwing styling.
 * Includes: Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
 *           TableFooter, Pagination, TableEmptyState
 *
 * Design tokens:
 *   Header bg        : #f8f9fa
 *   Header text      : #495057  12px SemiBold uppercase tracking-wide
 *   Row border-b     : #dee2e6
 *   Row hover        : #f8f9fa
 *   Cell text        : #212529  14px Regular
 *   Link text        : #6610f2
 *   Pagination text  : #495057  12px
 *   Active page btn  : #8540f5 purple
 */

// ── Table wrapper ─────────────────────────────────────────────────────────────
export function Table({ className, children, ...props }: React.HTMLAttributes<HTMLTableElement>) {
  return (
    <div className="w-full overflow-auto">
      <table
        className={cn(
          "w-full border-collapse text-sm font-[family-name:var(--font-ibm-plex-sans)]",
          className,
        )}
        {...props}
      >
        {children}
      </table>
    </div>
  );
}

// ── TableHeader ───────────────────────────────────────────────────────────────
export function TableHeader({ className, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <thead className={cn("bg-[#f8f9fa]", className)} {...props} />;
}

// ── TableBody ─────────────────────────────────────────────────────────────────
export function TableBody({ className, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody className={cn("bg-white", className)} {...props} />;
}

// ── TableFooter ───────────────────────────────────────────────────────────────
export function TableFooter({ className, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <tfoot className={cn("bg-[#f8f9fa] border-t border-[#dee2e6]", className)} {...props} />;
}

// ── TableRow ──────────────────────────────────────────────────────────────────
export function TableRow({
  className,
  selected,
  ...props
}: React.HTMLAttributes<HTMLTableRowElement> & { selected?: boolean }) {
  return (
    <tr
      className={cn(
        "border-b border-[#dee2e6] transition-colors duration-100",
        "hover:bg-[#f8f9fa]",
        selected && "bg-[#ede7ff]",
        className,
      )}
      {...props}
    />
  );
}

// ── TableHead ─────────────────────────────────────────────────────────────────
export interface TableHeadProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  sortable?: boolean;
  sortDirection?: "asc" | "desc" | null;
  onSort?: () => void;
}

export function TableHead({
  className,
  sortable,
  sortDirection,
  onSort,
  children,
  ...props
}: TableHeadProps) {
  return (
    <th
      className={cn(
        "h-10 px-3 text-left align-middle",
        "font-semibold text-[12px] text-[#495057] uppercase tracking-wider",
        "border-b border-[#dee2e6] whitespace-nowrap",
        sortable && "cursor-pointer select-none hover:text-[#212529]",
        className,
      )}
      onClick={sortable ? onSort : undefined}
      {...props}
    >
      <span className="inline-flex items-center gap-1">
        {children}
        {sortable && (
          <SortIcon direction={sortDirection ?? null} />
        )}
      </span>
    </th>
  );
}

// ── TableCell ─────────────────────────────────────────────────────────────────
export function TableCell({ className, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td
      className={cn(
        "h-12 px-3 align-middle text-[14px] text-[#212529]",
        className,
      )}
      {...props}
    />
  );
}

// ── TableCaption ──────────────────────────────────────────────────────────────
export function TableCaption({ className, ...props }: React.HTMLAttributes<HTMLTableCaptionElement>) {
  return (
    <caption
      className={cn("mt-4 text-sm text-[#495057] text-left", className)}
      {...props}
    />
  );
}

// ── TableLink ─────────────────────────────────────────────────────────────────
export function TableLink({ className, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={cn(
        "text-[#6610f2] underline-offset-2 hover:underline cursor-pointer",
        className,
      )}
      {...props}
    />
  );
}

// ── Pagination ────────────────────────────────────────────────────────────────
export interface PaginationProps {
  page: number;
  totalPages: number;
  totalItems: number;
  pageSize?: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({
  page,
  totalPages,
  totalItems,
  pageSize = 10,
  onPageChange,
  className,
}: PaginationProps) {
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalItems);

  return (
    <div
      className={cn(
        "flex items-center justify-between px-3 py-2.5",
        "text-[12px] text-[#495057] font-[family-name:var(--font-ibm-plex-sans)]",
        "border-t border-[#dee2e6] bg-[#f8f9fa]",
        className,
      )}
    >
      <span>
        Showing {start}–{end} of {totalItems}
      </span>
      <div className="flex items-center gap-1">
        <PageBtn onClick={() => onPageChange(1)} disabled={page === 1} aria-label="First">
          ⟨⟨
        </PageBtn>
        <PageBtn onClick={() => onPageChange(page - 1)} disabled={page === 1} aria-label="Previous">
          ‹
        </PageBtn>
        <span className="px-2">
          Page <strong className="text-[#212529]">{page}</strong> of {totalPages}
        </span>
        <PageBtn onClick={() => onPageChange(page + 1)} disabled={page === totalPages} aria-label="Next">
          ›
        </PageBtn>
        <PageBtn onClick={() => onPageChange(totalPages)} disabled={page === totalPages} aria-label="Last">
          ⟩⟩
        </PageBtn>
      </div>
    </div>
  );
}

function PageBtn({
  children,
  disabled,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(
        "w-6 h-6 flex items-center justify-center rounded text-[12px] transition-colors",
        disabled
          ? "text-[#ced4da] cursor-not-allowed"
          : "text-[#495057] hover:bg-[#e9ecef] hover:text-[#212529]",
      )}
      {...props}
    >
      {children}
    </button>
  );
}

// ── Empty state ───────────────────────────────────────────────────────────────
export function TableEmptyState({
  title = "No results to display",
  description = "Search results will appear here",
  className,
}: {
  title?: string;
  description?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-1 py-16",
        className,
      )}
    >
      <EmptyIcon />
      <p className="text-sm text-[#495057] font-[family-name:var(--font-ibm-plex-sans)]">
        {title}
      </p>
      <p className="text-xs text-[#087990] font-[family-name:var(--font-ibm-plex-sans)]">
        {description}
      </p>
    </div>
  );
}

// ── SVG helpers ───────────────────────────────────────────────────────────────
function SortIcon({ direction }: { direction: "asc" | "desc" | null }) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
      <path
        d="M5 2L8 5H2L5 2Z"
        fill={direction === "asc" ? "#8540f5" : "#adb5bd"}
      />
      <path
        d="M5 8L2 5H8L5 8Z"
        fill={direction === "desc" ? "#8540f5" : "#adb5bd"}
      />
    </svg>
  );
}

function EmptyIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden>
      <circle cx="20" cy="20" r="18" stroke="#ced4da" strokeWidth="2" />
      <path d="M14 20h12M20 14v12" stroke="#ced4da" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
