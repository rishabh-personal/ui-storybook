<script setup lang="ts">
/**
 * ZwingNumericTextBox — Zwing Console Vue 3
 *
 * Figma: Components → data → Input Stepper section
 * Wraps Syncfusion NumericTextBoxComponent with Zwing stepper styling.
 * Shows label, minus/plus buttons around the value, and optional error.
 */
import { NumericTextBoxComponent } from "@syncfusion/ej2-vue-inputs";

const props = withDefaults(
  defineProps<{
    modelValue?: number;
    label?: string;
    min?: number;
    max?: number;
    step?: number;
    decimals?: number;
    format?: string;
    disabled?: boolean;
    error?: string;
    required?: boolean;
    placeholder?: string;
  }>(),
  {
    modelValue: 0,
    label: "",
    min: undefined,
    max: undefined,
    step: 1,
    decimals: 0,
    format: "n0",
    disabled: false,
    error: "",
    required: false,
    placeholder: "",
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: number | null];
  change: [value: number | null];
}>();

function onChange(e: { value: number | null }) {
  emit("update:modelValue", e.value);
  emit("change", e.value);
}
</script>

<template>
  <div :class="['zwing-numeric-wrap', { 'zwing-numeric-wrap--error': !!error }]">
    <label v-if="label" class="zwing-numeric-label">
      {{ label }}<span v-if="required" class="zwing-numeric-required">*</span>
    </label>

    <NumericTextBoxComponent
      :value="modelValue"
      :min="min"
      :max="max"
      :step="step"
      :decimals="decimals"
      :format="format"
      :disabled="disabled"
      :placeholder="placeholder"
      :cssClass="error ? 'e-error' : ''"
      @change="onChange"
    />

    <span v-if="error" class="zwing-numeric-error">{{ error }}</span>
  </div>
</template>

<style scoped>
.zwing-numeric-wrap {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-family: 'IBM Plex Sans', sans-serif;
}

.zwing-numeric-label {
  font-size: 13px;
  font-weight: 500;
  color: #212529;
}

.zwing-numeric-required {
  color: #e03131;
  margin-left: 2px;
}

.zwing-numeric-error {
  font-size: 12px;
  color: #e03131;
}

/* Zwing style overrides */
:deep(.e-input-group.e-control-wrapper.e-input-focus) {
  border-color: #6610f2 !important;
  box-shadow: 0 0 0 2px rgba(102, 16, 242, 0.15) !important;
}
:deep(.e-input-group) {
  border-radius: 4px;
}
:deep(.e-input) {
  font-family: 'IBM Plex Sans', sans-serif !important;
  font-size: 14px;
  color: #212529;
  text-align: center;
}
/* Spin buttons styled as Zwing's +/- stepper */
:deep(.e-spin-up),
:deep(.e-spin-down) {
  color: #6610f2;
}
</style>
