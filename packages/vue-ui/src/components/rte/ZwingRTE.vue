<script setup lang="ts">
import { provide } from "vue";
import {
  RichTextEditorComponent as EjsRichtexteditor,
  Toolbar,
  Image,
  Link,
  HtmlEditor,
  Table,
  PasteCleanup,
  QuickToolbar,
  Count,
  FullScreen,
} from "@syncfusion/ej2-vue-richtexteditor";

// Register all required Syncfusion RTE services
provide("richtexteditor", [
  Toolbar,
  Image,
  Link,
  HtmlEditor,
  Table,
  PasteCleanup,
  QuickToolbar,
  Count,
  FullScreen,
]);

export interface ToolbarSettings {
  type?: "Expand" | "MultiRow" | "Scrollable";
  items?: string[];
}

const props = withDefaults(
  defineProps<{
    modelValue?: string;
    /** Editor height (px or %) */
    height?: string;
    /** Placeholder text shown when empty */
    placeholder?: string;
    /** Override the toolbar configuration */
    toolbarSettings?: ToolbarSettings;
    /** Make editor read-only */
    readonly?: boolean;
    disabled?: boolean;
    /** Field label shown above the editor */
    label?: string;
    /** Error message */
    error?: string;
    /** Show character count */
    showCount?: boolean;
    /** Max character limit (0 = unlimited) */
    maxLength?: number;
  }>(),
  {
    modelValue: "",
    height: "300px",
    placeholder: "Type or paste content here...",
    // Zwing default toolbar — inline to satisfy Vue's withDefaults hoisting rule
    toolbarSettings: () => ({
      type: "Expand" as const,
      items: [
        "Bold", "Italic", "Underline", "StrikeThrough", "|",
        "FontName", "FontSize", "FontColor", "BackgroundColor", "|",
        "Formats", "Alignments", "|",
        "OrderedList", "UnorderedList", "Outdent", "Indent", "|",
        "CreateLink", "Image", "CreateTable", "|",
        "SourceCode", "Undo", "Redo", "FullScreen",
      ],
    }),
    readonly: false,
    disabled: false,
    showCount: false,
    maxLength: 0,
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
  change: [value: string];
}>();

function handleChange(args: { value: string }) {
  emit("update:modelValue", args.value ?? "");
  emit("change", args.value ?? "");
}
</script>

<template>
  <div class="zwing-rte flex flex-col gap-1">
    <label v-if="label" class="text-sm font-medium text-[#212529]">
      {{ label }}
    </label>
    <ejs-richtexteditor
      :value="modelValue"
      :height="height"
      :placeholder="placeholder"
      :toolbar-settings="toolbarSettings"
      :readonly="readonly"
      :enabled="!disabled"
      :show-char-count="showCount"
      :max-length="maxLength > 0 ? maxLength : undefined"
      :class="error ? 'e-error' : ''"
      @change="handleChange"
    />
    <p v-if="error" class="text-xs text-[#dc3545] mt-0.5">{{ error }}</p>
  </div>
</template>
