"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Upload — Zwing Console design system
 *
 * Components:
 *   FileUpload    - drag-and-drop zone with Browse button
 *   UploadedFile  - a single uploaded file row (icon + name + size + remove)
 *
 * Design tokens:
 *   Browse btn  : bg #0dcaf0 (cyan), text #055160
 *   Drop text   : #6c757d 14px
 *   File icon   : teal (#0dcaf0 bg, #ffffff icon)
 *   Filename    : #212529 14px Medium (truncated)
 *   File size   : #6c757d 12px
 *   Remove btn  : #adb5bd  hover #495057
 */

// ── FileUpload (dropzone) ─────────────────────────────────────────────────────
export interface FileUploadProps {
  label?: string;
  accept?: string;
  multiple?: boolean;
  onFilesChange?: (files: File[]) => void;
  className?: string;
}

export function FileUpload({
  label = "Attachments",
  accept,
  multiple = true,
  onFilesChange,
  className,
}: FileUploadProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = React.useState(false);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    onFilesChange?.(Array.from(files));
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {label && (
        <p className="text-[12px] font-[family-name:var(--font-ibm-plex-sans)] text-[#495057]">
          {label}
        </p>
      )}
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "flex items-center gap-2 px-3 py-2 rounded border border-dashed transition-colors",
          isDragging ? "border-[#8540f5] bg-[#f5f0ff]" : "border-[#dee2e6] bg-white",
        )}
      >
        {/* Browse button */}
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="shrink-0 px-3 py-1 rounded text-[13px] font-medium bg-[#0dcaf0] text-[#055160] hover:bg-[#0aa8cc] transition-colors font-[family-name:var(--font-ibm-plex-sans)]"
        >
          Browse
        </button>
        <p className="text-[13px] text-[#6c757d] font-[family-name:var(--font-ibm-plex-sans)]">
          or drop files here
        </p>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="sr-only"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>
    </div>
  );
}

// ── UploadedFile ──────────────────────────────────────────────────────────────
export interface UploadedFileProps {
  name: string;
  size?: string;
  onRemove?: () => void;
  className?: string;
}

export function UploadedFile({ name, size, onRemove, className }: UploadedFileProps) {
  // Truncate filename to ~24 chars for display
  const displayName = name.length > 28 ? name.slice(0, 24) + "…" + name.slice(name.lastIndexOf(".")) : name;

  return (
    <div
      className={cn(
        "flex items-center gap-2 py-1.5",
        className,
      )}
    >
      {/* File icon */}
      <span className="shrink-0 size-8 rounded flex items-center justify-center bg-[#0dcaf0]">
        <FileDocIcon />
      </span>

      {/* Name + size */}
      <div className="flex-1 min-w-0">
        <p className="text-[13px] font-medium text-[#212529] truncate font-[family-name:var(--font-ibm-plex-sans)]">
          {displayName}
        </p>
        {size && (
          <p className="text-[11px] text-[#6c757d] font-[family-name:var(--font-ibm-plex-sans)]">
            {size}
          </p>
        )}
      </div>

      {/* Remove */}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="shrink-0 text-[#adb5bd] hover:text-[#495057] transition-colors"
          aria-label={`Remove ${name}`}
        >
          <RemoveIcon />
        </button>
      )}
    </div>
  );
}

// ── UploadList ────────────────────────────────────────────────────────────────
export interface UploadListProps {
  label?: string;
  accept?: string;
  files?: Array<{ name: string; size?: string }>;
  onFilesChange?: (files: File[]) => void;
  onRemoveFile?: (index: number) => void;
  columns?: 1 | 2 | 4;
  className?: string;
}

export function UploadList({
  label,
  accept,
  files = [],
  onFilesChange,
  onRemoveFile,
  columns = 1,
  className,
}: UploadListProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <FileUpload label={label} accept={accept} onFilesChange={onFilesChange} />
      {files.length > 0 && (
        <div
          className={cn(
            "grid gap-x-4",
            columns === 4 && "grid-cols-4",
            columns === 2 && "grid-cols-2",
            columns === 1 && "grid-cols-1",
          )}
        >
          {files.map((f, i) => (
            <UploadedFile
              key={i}
              name={f.name}
              size={f.size}
              onRemove={onRemoveFile ? () => onRemoveFile(i) : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ── Icons ─────────────────────────────────────────────────────────────────────
function FileDocIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M10.5 2H4.5a1 1 0 00-1 1v12a1 1 0 001 1h9a1 1 0 001-1V6.5L10.5 2z"
        stroke="white"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path d="M10.5 2V6.5H14.5" stroke="white" strokeWidth="1.25" strokeLinejoin="round" />
      <path d="M6.5 9.5h5M6.5 12h3" stroke="white" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}

function RemoveIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.25" />
      <path d="M6 6L12 12M12 6L6 12" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}
