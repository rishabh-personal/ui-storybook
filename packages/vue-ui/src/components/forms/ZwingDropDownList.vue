<script setup lang="ts">
/**
 * ZwingDropDownList — Zwing Console Vue 3
 *
 * Figma: Components → data → Input Badge (dropdown variant) + Modals → Filter Dropdowns
 * Wraps Syncfusion DropDownListComponent with Zwing label, error, and theming.
 */
import { DropDownListComponent } from "@syncfusion/ej2-vue-dropdowns";

export type DropDownItem = { text: string; value: string | number; disabled?: boolean };

const props = withDefaults(
  defineProps<{
    modelValue?: string | number | null;
    label?: string;
    placeholder?: string;
    items?: DropDownItem[];
    textField?: string;
    valueField?: string;
    disabled?: boolean;
    error?: string;
    required?: boolean;
    allowFiltering?: boolean;
  }>(),
  {
    modelValue: null,
    label: "",
    placeholder: "Select",
    items: () => [],
    textField: "text",
    valueField: "value",
    disabled: false,
    error: "",
    required: false,
    allowFiltering: false,
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: string | number | null];
  change: [value: string | number | null];
}>();

function onChange(e: { value: string | number | null }) {
  emit("update:modelValue", e.value);
  emit("change", e.value);
}
</script>

<template>
  <div :class="['zwing-dd-wrap', { 'zwing-dd-wrap--error': !!error }]">
    <label v-if="label" class="zwing-dd-label">
      {{ label }}<span v-if="required" class="zwing-dd-required">*</span>
    </label>

    <DropDownListComponent
      :value="modelValue"
      :dataSource="items"
      :fields="{ text: textField, value: valueField }"
      :placeholder="placeholder"
      :disabled="disabled"
      :allowFiltering="allowFiltering"
      :cssClass="error ? 'e-error' : ''"
      @change="onChange"
    />

    <span v-if="error" class="zwing-dd-error">{{ error }}</span>
  </div>
</template>

<style scoped>
.zwing-dd-wrap {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-family: 'IBM Plex Sans', sans-serif;
}

.zwing-dd-label {
  font-size: 13px;
  font-weight: 500;
  color: #212529;
}

.zwing-dd-required { color: #e03131; margin-left: 2px; }
.zwing-dd-error    { font-size: 12px; color: #e03131; }

/* Zwing purple focus */
:deep(.e-dropdownlist.e-input-group.e-input-focus) {
  border-color: #6610f2 !important;
  box-shadow: 0 0 0 2px rgba(102, 16, 242, 0.15) !important;
}
:deep(.e-ddl.e-input-group) {
  border-radius: 4px;
}
:deep(.e-dropdownlist) {
  font-family: 'IBM Plex Sans', sans-serif !important;
  font-size: 14px;
  color: #212529;
}
/* Popup item hover */
:deep(.e-list-item.e-hover),
:deep(.e-list-item.e-active) {
  background: #e9d8fd !important;
  color: #6610f2 !important;
}
</style>
