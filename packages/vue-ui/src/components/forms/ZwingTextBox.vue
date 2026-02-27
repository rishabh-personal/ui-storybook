<script setup lang="ts">
/**
 * ZwingTextBox — Zwing Console Vue 3
 *
 * Figma: Components → data → Input section
 * Wraps Syncfusion TextBoxComponent with Zwing label, error, and prefix-icon support.
 * v-model bound to modelValue.
 */
import { TextBoxComponent } from "@syncfusion/ej2-vue-inputs";

export type TextBoxType = "text" | "email" | "password" | "search" | "tel" | "url";

const props = withDefaults(
  defineProps<{
    modelValue?: string;
    label?: string;
    placeholder?: string;
    type?: TextBoxType;
    disabled?: boolean;
    readonly?: boolean;
    error?: string;
    required?: boolean;
    floatLabel?: "Auto" | "Always" | "Never";
  }>(),
  {
    modelValue: "",
    label: "",
    placeholder: "",
    type: "text",
    disabled: false,
    readonly: false,
    error: "",
    required: false,
    floatLabel: "Never",
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
  change: [value: string];
  blur: [e: FocusEvent];
}>();

function onInput(e: { value: string }) {
  emit("update:modelValue", e.value ?? "");
  emit("change", e.value ?? "");
}
</script>

<template>
  <div :class="['zwing-textbox-wrap', { 'zwing-textbox-wrap--error': !!error }]">
    <label v-if="label" class="zwing-textbox-label">
      {{ label }}<span v-if="required" class="zwing-textbox-required">*</span>
    </label>

    <TextBoxComponent
      :value="modelValue"
      :type="type"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :floatLabelType="floatLabel"
      :cssClass="error ? 'e-error' : ''"
      @input="onInput"
      @blur="$emit('blur', $event)"
    />

    <span v-if="error" class="zwing-textbox-error">{{ error }}</span>
  </div>
</template>

<style scoped>
.zwing-textbox-wrap {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-family: 'IBM Plex Sans', sans-serif;
}

.zwing-textbox-label {
  font-size: 13px;
  font-weight: 500;
  color: #212529;
}

.zwing-textbox-required {
  color: #e03131;
  margin-left: 2px;
}

.zwing-textbox-error {
  font-size: 12px;
  color: #e03131;
  margin-top: 2px;
}

/* Override Syncfusion focus ring to match Zwing purple */
:deep(.e-input-group.e-control-wrapper.e-input-focus),
:deep(.e-input-group.e-control-wrapper:not(.e-disabled).e-input-focus) {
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
}
</style>
