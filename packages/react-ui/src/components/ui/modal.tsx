"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { cn } from "@/lib/utils";

/**
 * Modal — Zwing Console design system
 *
 * Built on @radix-ui/react-dialog for a11y (focus trap, overlay, ESC).
 *
 * Usage:
 *   <Modal trigger={<Button>Open</Button>} title="Title" description="...">
 *     <ModalFooter>
 *       <Button variant="primary">Save</Button>
 *       <Button variant="secondary">Cancel</Button>
 *     </ModalFooter>
 *   </Modal>
 */

// ── Design tokens ─────────────────────────────────────────────────────────────
// Panel  : white bg, 6px radius, shadow 2px 4px 16px rgba(0,0,0,0.16), 24px padding
// Title  : 20px IBM Plex Sans Medium  #212529
// Desc   : 14px IBM Plex Sans Regular #495057  line-height 22px
// Overlay: rgba(0,0,0,0.4)

// ── Re-exports ────────────────────────────────────────────────────────────────
export const ModalRoot = Dialog.Root;
export const ModalTrigger = Dialog.Trigger;

// ── Overlay ───────────────────────────────────────────────────────────────────
const ModalOverlay = React.forwardRef<
  React.ElementRef<typeof Dialog.Overlay>,
  React.ComponentPropsWithoutRef<typeof Dialog.Overlay>
>(({ className, ...props }, ref) => (
  <Dialog.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-black/40",
      "data-[state=open]:animate-in data-[state=open]:fade-in-0",
      "data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
      className,
    )}
    {...props}
  />
));
ModalOverlay.displayName = "ModalOverlay";

// ── Content ───────────────────────────────────────────────────────────────────
const ModalContent = React.forwardRef<
  React.ElementRef<typeof Dialog.Content>,
  React.ComponentPropsWithoutRef<typeof Dialog.Content>
>(({ className, children, ...props }, ref) => (
  <Dialog.Portal>
    <ModalOverlay />
    <Dialog.Content
      ref={ref}
      className={cn(
        // Positioning
        "fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2",
        // Panel style
        "w-[500px] max-w-[calc(100vw-2rem)] bg-white rounded-[6px]",
        "shadow-[2px_4px_16px_0px_rgba(0,0,0,0.16)]",
        "p-6 flex flex-col gap-10 overflow-hidden",
        // Animation
        "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
        "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
        "focus:outline-none",
        className,
      )}
      {...props}
    >
      {children}
    </Dialog.Content>
  </Dialog.Portal>
));
ModalContent.displayName = "ModalContent";

// ── Header ────────────────────────────────────────────────────────────────────
export interface ModalHeaderProps {
  title: React.ReactNode;
  icon?: React.ReactNode;
  showClose?: boolean;
  className?: string;
}

function ModalHeader({ title, icon, showClose = true, className }: ModalHeaderProps) {
  return (
    <div className={cn("flex items-start gap-4 w-full", className)}>
      {/* Icon + title */}
      <div className="flex flex-1 items-center gap-1 min-w-0">
        {icon && <span className="shrink-0">{icon}</span>}
        <Dialog.Title
          className={cn(
            "font-[family-name:var(--font-ibm-plex-sans)] font-medium text-[20px] leading-7",
            "text-[#212529] whitespace-pre-wrap",
          )}
        >
          {title}
        </Dialog.Title>
      </div>

      {/* Close button */}
      {showClose && (
        <Dialog.Close asChild>
          <button
            type="button"
            className={cn(
              "shrink-0 p-1 rounded-[4px] text-[#495057]",
              "hover:bg-black/10 transition-colors",
              "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6ea8fe]",
            )}
            aria-label="Close"
          >
            <XIcon />
          </button>
        </Dialog.Close>
      )}
    </div>
  );
}

// ── Body ──────────────────────────────────────────────────────────────────────
function ModalBody({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-2 w-full pr-12", className)}>
      {children}
    </div>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
export function ModalFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {children}
    </div>
  );
}

// ── Compound Modal ────────────────────────────────────────────────────────────
export interface ModalProps {
  /** Element that opens the modal */
  trigger?: React.ReactElement;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  showClose?: boolean;
  children?: React.ReactNode;
  className?: string;
}

export function Modal({
  trigger,
  open,
  defaultOpen,
  onOpenChange,
  title,
  description,
  icon,
  showClose = true,
  children,
  className,
}: ModalProps) {
  return (
    <Dialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger && <ModalTrigger asChild>{trigger}</ModalTrigger>}

      <ModalContent className={className}>
        {/* Content wrapper (header + description) */}
        <div className="flex flex-col gap-2 w-full">
          <ModalHeader title={title} icon={icon} showClose={showClose} />
          {description && (
            <ModalBody>
              <Dialog.Description
                className={cn(
                  "font-[family-name:var(--font-ibm-plex-sans)] font-normal text-[14px] leading-[22px]",
                  "text-[#495057] whitespace-pre-wrap",
                )}
              >
                {description}
              </Dialog.Description>
            </ModalBody>
          )}
        </div>

        {/* Footer or other content */}
        {children}
      </ModalContent>
    </Dialog.Root>
  );
}

// ── X Icon ────────────────────────────────────────────────────────────────────
function XIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d="M5 5L15 15M15 5L5 15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
