<script setup lang="ts">
/**
 * ZwingMultiSelect — Zwing Console Vue 3
 *
 * Figma: Components → data → Input Badge section (tag/chip-style multi-select)
 * Wraps Syncfusion MultiSelectComponent — chips appear as Zwing teal badges.
 */
import { MultiSelectComponent } from "@syncfusion/ej2-vue-dropdowns";

export type MultiSelectItem = { text: string; value: string | number };

const props = withDefaults(
  defineProps<{
    modelValue?: (string | number)[];
    label?: string;
    placeholder?: string;
    items?: MultiSelectItem[];
    textField?: string;
    valueField?: string;
    disabled?: boolean;
    error?: string;
    required?: boolean;
    allowFiltering?: boolean;
    mode?: "Default" | "Box" | "CheckBox" | "Delimiter";
    maxSelections?: number;
  }>(),
  {
    modelValue: () => [],
    label: "",
    placeholder: "Select options",
    items: () => [],
    textField: "text",
    valueField: "value",
    disabled: false,
    error: "",
    required: false,
    allowFiltering: true,
    mode: "Box",
    maxSelections: undefined,
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: (string | number)[]];
  change: [value: (string | number)[]];
}>();

function onChange(e: { value: (string | number)[] }) {
  emit("update:modelValue", e.value ?? []);
  emit("change", e.value ?? []);
}
</script>

<template>
  <div :class="['zwing-ms-wrap', { 'zwing-ms-wrap--error': !!error }]">
    <label v-if="label" class="zwing-ms-label">
      {{ label }}<span v-if="required" class="zwing-ms-required">*</span>
    </label>

    <MultiSelectComponent
      :value="modelValue"
      :dataSource="items"
      :fields="{ text: textField, value: valueField }"
      :placeholder="placeholder"
      :disabled="disabled"
      :allowFiltering="allowFiltering"
      :mode="mode"
      :maximumSelectionLength="maxSelections"
      :cssClass="error ? 'e-error' : ''"
      @change="onChange"
    />

    <span v-if="error" class="zwing-ms-error">{{ error }}</span>
  </div>
</template>

<style scoped>
.zwing-ms-wrap {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-family: 'IBM Plex Sans', sans-serif;
}

.zwing-ms-label { font-size: 13px; font-weight: 500; color: #212529; }
.zwing-ms-required { color: #e03131; margin-left: 2px; }
.zwing-ms-error    { font-size: 12px; color: #e03131; }

/* Zwing purple focus */
:deep(.e-multiselect.e-input-group.e-input-focus) {
  border-color: #6610f2 !important;
  box-shadow: 0 0 0 2px rgba(102, 16, 242, 0.15) !important;
}
:deep(.e-multiselect) {
  border-radius: 4px;
  font-family: 'IBM Plex Sans', sans-serif !important;
}

/* Chips → Zwing teal badge style */
:deep(.e-chips) {
  background: #cff4fc !important;
  color: #0a6983 !important;
  border-radius: 100px !important;
  font-size: 12px !important;
  font-weight: 600 !important;
}
:deep(.e-chips .e-chips-close::before) {
  color: #0a6983 !important;
}
:deep(.e-chips:hover) {
  background: #9eeaf9 !important;
}
/* Popup item hover */
:deep(.e-list-item.e-hover),
:deep(.e-list-item.e-active) {
  background: #e9d8fd !important;
  color: #6610f2 !important;
}
</style>
