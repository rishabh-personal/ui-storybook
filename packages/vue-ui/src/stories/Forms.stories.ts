import type { Meta, StoryObj } from "@storybook/vue3";
import { defineComponent, h, ref } from "vue";
import ZwingTextBox from "../components/forms/ZwingTextBox.vue";
import ZwingNumericTextBox from "../components/forms/ZwingNumericTextBox.vue";
import ZwingSwitch from "../components/forms/ZwingSwitch.vue";
import ZwingDropDownList from "../components/forms/ZwingDropDownList.vue";
import ZwingMultiSelect from "../components/forms/ZwingMultiSelect.vue";

// CSS imports for Syncfusion
import "@syncfusion/ej2-base/styles/material3.css";
import "@syncfusion/ej2-inputs/styles/material3.css";
import "@syncfusion/ej2-dropdowns/styles/material3.css";
import "@syncfusion/ej2-buttons/styles/material3.css";

const meta: Meta = {
  title: "Forms",
};
export default meta;

const sampleItems = [
  { text: "Option A", value: "a" },
  { text: "Option B", value: "b" },
  { text: "Option C", value: "c" },
  { text: "Option D", value: "d" },
];

export const AllFormControls: StoryObj = {
  render: () =>
    defineComponent({
      setup() {
        const text = ref("");
        const num = ref(0);
        const toggled = ref(false);
        const selected = ref(null);
        const multi = ref([]);

        return () =>
          h("div", { style: "display:flex;flex-direction:column;gap:24px;padding:32px;max-width:420px;" }, [
            h(ZwingTextBox, {
              modelValue: text.value,
              label: "App Name",
              placeholder: "Enter app name",
              required: true,
              "onUpdate:modelValue": (v: string) => (text.value = v),
            }),
            h(ZwingTextBox, {
              modelValue: "",
              label: "Error State",
              placeholder: "Enter value",
              error: "This field is required.",
            }),
            h(ZwingNumericTextBox, {
              modelValue: num.value,
              label: "Stock Quantity",
              min: 0,
              max: 9999,
              step: 1,
              "onUpdate:modelValue": (v: number | null) => (num.value = v ?? 0),
            }),
            h(ZwingSwitch, {
              modelValue: toggled.value,
              label: toggled.value ? "Toggle On" : "Toggle Off",
              "onUpdate:modelValue": (v: boolean) => (toggled.value = v),
            }),
            h(ZwingDropDownList, {
              modelValue: selected.value,
              label: "Category",
              placeholder: "Select category",
              items: sampleItems,
              "onUpdate:modelValue": (v: unknown) => (selected.value = v as null),
            }),
            h(ZwingMultiSelect, {
              modelValue: multi.value,
              label: "Tags",
              placeholder: "Select tags",
              items: sampleItems,
              mode: "Box",
              "onUpdate:modelValue": (v: unknown[]) => (multi.value = v as never[]),
            }),
          ]);
      },
    }),
};

export const TextBoxVariants: StoryObj = {
  render: () =>
    defineComponent({
      setup() {
        return () =>
          h("div", { style: "display:flex;flex-direction:column;gap:16px;padding:32px;max-width:360px;" }, [
            h(ZwingTextBox, { label: "Default", placeholder: "Placeholder" }),
            h(ZwingTextBox, { label: "Required", placeholder: "Placeholder", required: true }),
            h(ZwingTextBox, { label: "Error", placeholder: "Placeholder", error: "This field is required." }),
            h(ZwingTextBox, { label: "Disabled", placeholder: "Placeholder", disabled: true }),
            h(ZwingTextBox, { label: "Password", placeholder: "Enter password", type: "password" }),
          ]);
      },
    }),
};

export const SwitchVariants: StoryObj = {
  render: () =>
    defineComponent({
      setup() {
        const vals = ref([false, true, false]);
        return () =>
          h("div", { style: "display:flex;flex-direction:column;gap:16px;padding:32px;" }, [
            ...(["sm", "md", "lg"] as const).map((size, i) =>
              h(ZwingSwitch, {
                modelValue: vals.value[i],
                label: `${size.toUpperCase()} — ${vals.value[i] ? "On" : "Off"}`,
                size,
                "onUpdate:modelValue": (v: boolean) => (vals.value[i] = v),
              })
            ),
            h(ZwingSwitch, { modelValue: false, label: "Disabled", disabled: true }),
          ]);
      },
    }),
};
