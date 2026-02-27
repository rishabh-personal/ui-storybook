/**
 * @zwing/ui — Zwing Console Design System
 *
 * Central barrel export. Import components like:
 *   import { Button, Badge, Modal } from "@zwing/ui"
 */

// ── Primitives ────────────────────────────────────────────────────────────────
export * from "./components/ui/button";
export * from "./components/ui/badge";
export * from "./components/ui/input";

// ── Forms & Inputs ────────────────────────────────────────────────────────────
export * from "./components/ui/selection";
export * from "./components/ui/data-field";
export * from "./components/ui/search-bar";
export * from "./components/ui/upload";
export * from "./components/ui/toggle";

// ── Feedback & Display ────────────────────────────────────────────────────────
export * from "./components/ui/info-section";
export * from "./components/ui/placeholder";
export * from "./components/ui/progress";
export * from "./components/ui/tooltip";

// ── Navigation & Layout ───────────────────────────────────────────────────────
export * from "./components/ui/navigation";
export * from "./components/ui/tabs";

// ── Data ──────────────────────────────────────────────────────────────────────
export * from "./components/ui/table";

// ── Overlays ──────────────────────────────────────────────────────────────────
export * from "./components/ui/modal";
export * from "./components/ui/dropdown";

// ── Cards ─────────────────────────────────────────────────────────────────────
export * from "./components/ui/app-card";

// ── Utils ─────────────────────────────────────────────────────────────────────
export { cn } from "./lib/utils";
