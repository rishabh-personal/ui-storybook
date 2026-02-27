"use client";

import * as React from "react";
import * as RadixTooltip from "@radix-ui/react-tooltip";
import { cn } from "@/lib/utils";

/**
 * Tooltip — Zwing Console design system
 *
 * Wraps @radix-ui/react-tooltip with Zwing styling:
 *   bg: black  text: #f8f9fa  font: IBM Plex Sans SemiBold 12px
 *   4px border-radius, 6px padding, arrow pointer
 *
 * side: top | bottom | left | right  (default: top)
 */

// ── Provider ──────────────────────────────────────────────────────────────────
export const TooltipProvider = RadixTooltip.Provider;

// ── Root ──────────────────────────────────────────────────────────────────────
export const TooltipRoot = RadixTooltip.Root;

// ── Trigger ───────────────────────────────────────────────────────────────────
export const TooltipTrigger = RadixTooltip.Trigger;

// ── Content ───────────────────────────────────────────────────────────────────
export interface TooltipContentProps
  extends React.ComponentPropsWithoutRef<typeof RadixTooltip.Content> {
  showArrow?: boolean;
}

export const TooltipContent = React.forwardRef<
  React.ElementRef<typeof RadixTooltip.Content>,
  TooltipContentProps
>(({ className, sideOffset = 6, showArrow = true, children, ...props }, ref) => (
  <RadixTooltip.Portal>
    <RadixTooltip.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        // Base
        "z-50 max-w-[200px] rounded-[4px] bg-black px-[6px] py-[6px]",
        // Text
        "font-[family-name:var(--font-ibm-plex-sans)] font-semibold text-[12px] leading-[15px] text-[#f8f9fa] text-center",
        // Animation
        "animate-in fade-in-0 zoom-in-95",
        "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
        "data-[side=bottom]:slide-in-from-top-2",
        "data-[side=top]:slide-in-from-bottom-2",
        "data-[side=left]:slide-in-from-right-2",
        "data-[side=right]:slide-in-from-left-2",
        className,
      )}
      {...props}
    >
      {children}
      {showArrow && (
        <RadixTooltip.Arrow className="fill-black" width={8} height={4} />
      )}
    </RadixTooltip.Content>
  </RadixTooltip.Portal>
));
TooltipContent.displayName = "TooltipContent";

// ── Convenience wrapper ───────────────────────────────────────────────────────
export interface TooltipProps {
  content: React.ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  sideOffset?: number;
  delayDuration?: number;
  children: React.ReactNode;
}

export function Tooltip({
  content,
  side = "top",
  sideOffset = 6,
  delayDuration = 200,
  children,
}: TooltipProps) {
  return (
    <TooltipProvider delayDuration={delayDuration}>
      <TooltipRoot>
        <TooltipTrigger asChild>{children}</TooltipTrigger>
        <TooltipContent side={side} sideOffset={sideOffset}>
          {content}
        </TooltipContent>
      </TooltipRoot>
    </TooltipProvider>
  );
}
