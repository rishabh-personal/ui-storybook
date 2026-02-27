/**
 * @zwing/vue-ui — Zwing Console Vue 3 Design System (Syncfusion)
 *
 * Import components:
 *   import { ZwingButton, ZwingChart, ZwingDatePicker, ZwingRTE } from "@zwing/vue-ui"
 *   import "@zwing/vue-ui/styles"   // CSS: Syncfusion Material3 + Zwing tokens
 */

// ── Base (pure Vue, Figma-matched) ─────────────────────────────────────────
export { ZwingButton, ZwingBadge, ZwingStatCard } from "./components/base";
export type { ButtonVariant, ButtonSize } from "./components/base";
export type { BadgeColor, BadgeStyle } from "./components/base";
export type { TrendDirection, StatusIcon } from "./components/base";

// ── Charts ─────────────────────────────────────────────────────────────────
export { ZwingChart, ZwingSparkline } from "./components/charts";
export type { SeriesConfig, AxisConfig, ChartType, LegendPosition } from "./components/charts";

// ── Form Inputs (Syncfusion) ────────────────────────────────────────────────
export {
  ZwingDatePicker,
  ZwingTimePicker,
  ZwingColorPicker,
  ZwingSlider,
  ZwingSignature,
} from "./components/inputs";
export type { ColorPickerMode, SliderType } from "./components/inputs";

// ── Form Controls (Syncfusion — new) ───────────────────────────────────────
export {
  ZwingTextBox,
  ZwingNumericTextBox,
  ZwingSwitch,
  ZwingDropDownList,
  ZwingMultiSelect,
} from "./components/forms";
export type { TextBoxType, SwitchSize, DropDownItem, MultiSelectItem } from "./components/forms";

// ── Navigation (Syncfusion) ────────────────────────────────────────────────
export { ZwingTabs } from "./components/navigation";
export type { TabItem } from "./components/navigation";

// ── Feedback (Syncfusion) ──────────────────────────────────────────────────
export { ZwingDialog, ZwingProgressBar } from "./components/feedback";
export type { DialogVariant } from "./components/feedback";

// ── Rich Text Editor (Syncfusion) ──────────────────────────────────────────
export { ZwingRTE } from "./components/rte";
export type { ToolbarSettings } from "./components/rte";
