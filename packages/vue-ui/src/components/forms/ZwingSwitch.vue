<script setup lang="ts">
/**
 * ZwingSwitch — Zwing Console Vue 3
 *
 * Figma: Components → toggle → Switch section
 * Wraps Syncfusion SwitchComponent with Zwing theming.
 * On-state: purple (#6610f2). Off-state: teal-gray.
 * Sizes: sm | md (default) | lg
 */
import { SwitchComponent } from "@syncfusion/ej2-vue-buttons";

export type SwitchSize = "sm" | "md" | "lg";

const props = withDefaults(
  defineProps<{
    modelValue?: boolean;
    label?: string;
    labelPosition?: "before" | "after";
    size?: SwitchSize;
    disabled?: boolean;
  }>(),
  {
    modelValue: false,
    label: "",
    labelPosition: "after",
    size: "md",
    disabled: false,
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
  change: [value: boolean];
}>();

function onChange(e: { checked: boolean }) {
  emit("update:modelValue", e.checked);
  emit("change", e.checked);
}
</script>

<template>
  <label :class="['zwing-switch-wrap', `zwing-switch-wrap--${size}`]">
    <span v-if="label && labelPosition === 'before'" class="zwing-switch-label zwing-switch-label--before">
      {{ label }}
    </span>

    <SwitchComponent
      :checked="modelValue"
      :disabled="disabled"
      @change="onChange"
    />

    <span v-if="label && labelPosition === 'after'" class="zwing-switch-label zwing-switch-label--after">
      {{ label }}
    </span>
  </label>
</template>

<style scoped>
.zwing-switch-wrap {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
  font-family: 'IBM Plex Sans', sans-serif;
}
.zwing-switch-wrap--sm { gap: 6px; }
.zwing-switch-wrap--lg { gap: 10px; }

.zwing-switch-label {
  font-size: 14px;
  color: #212529;
  font-weight: 500;
}

/* Syncfusion Switch → Zwing purple on-state */
:deep(.e-switch-wrapper .e-switch-on) {
  background: #6610f2 !important;
}
:deep(.e-switch-wrapper.e-switch-active .e-switch-inner) {
  background: #6610f2 !important;
  border-color: #6610f2 !important;
}
:deep(.e-switch-wrapper .e-switch-handle.e-switch-active-handle) {
  background: #fff !important;
}

/* Size variants via CSS transform */
.zwing-switch-wrap--sm :deep(.e-switch-wrapper) {
  transform: scale(0.8);
  transform-origin: center;
}
.zwing-switch-wrap--lg :deep(.e-switch-wrapper) {
  transform: scale(1.2);
  transform-origin: center;
}
</style>
