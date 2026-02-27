import type { Meta, StoryObj } from "@storybook/vue3";
import { defineComponent, h, ref } from "vue";
import ZwingDialog from "../components/feedback/ZwingDialog.vue";
import ZwingProgressBar from "../components/feedback/ZwingProgressBar.vue";
import ZwingButton from "../components/base/ZwingButton.vue";

import "@syncfusion/ej2-base/styles/material3.css";
import "@syncfusion/ej2-popups/styles/material3.css";

const meta: Meta = {
  title: "Feedback",
};
export default meta;

// ─── Progress Bar ─────────────────────────────────────────────────────────────

export const ProgressBars: StoryObj = {
  render: () =>
    defineComponent({
      setup() {
        return () =>
          h("div", {
            style: "display:flex;flex-direction:column;gap:20px;padding:32px;max-width:440px;background:#fff;border:1px solid #dee2e6;border-radius:8px;",
          }, [
            h(ZwingProgressBar, {
              value: 10,
              label: "Checking products to import",
              info: "Any information of note can be displayed here",
            }),
            h(ZwingProgressBar, {
              value: 45,
              label: "Adding products to transaction",
              info: "Any information of note can be displayed here",
            }),
            h(ZwingProgressBar, {
              value: 100,
              label: "Finalising import",
              info: "Any information of note can be displayed here",
            }),
          ]);
      },
    }),
};

// ─── Dialog ──────────────────────────────────────────────────────────────────

export const DefaultDialog: StoryObj = {
  render: () =>
    defineComponent({
      setup() {
        const open = ref(false);
        return () =>
          h("div", { style: "padding:32px;" }, [
            h(ZwingButton, { onClick: () => (open.value = true) }, () => "Open Dialog"),
            h(ZwingDialog, {
              visible: open.value,
              title: "Modal Title",
              description: "Modal description — any supporting text goes here.",
              primaryLabel: "Primary",
              secondaryLabel: "Secondary",
              "onUpdate:visible": (v: boolean) => (open.value = v),
            }),
          ]);
      },
    }),
};

export const DeleteConfirmDialog: StoryObj = {
  render: () =>
    defineComponent({
      setup() {
        const open = ref(false);
        return () =>
          h("div", { style: "padding:32px;" }, [
            h(ZwingButton, { variant: "danger", onClick: () => (open.value = true) }, () => "Delete Entity"),
            h(ZwingDialog, {
              visible: open.value,
              variant: "delete",
              title: "Delete Entity",
              description: "Are you sure you want to delete EntityName? This action cannot be undone.",
              primaryLabel: "Yes, Delete",
              secondaryLabel: "Do not Delete",
              "onUpdate:visible": (v: boolean) => (open.value = v),
            }),
          ]);
      },
    }),
};

export const DeactivateDialog: StoryObj = {
  render: () =>
    defineComponent({
      setup() {
        const open = ref(false);
        return () =>
          h("div", { style: "padding:32px;" }, [
            h(ZwingButton, { variant: "primary-subdued", onClick: () => (open.value = true) }, () => "Deactivate Entity"),
            h(ZwingDialog, {
              visible: open.value,
              variant: "deactivate",
              title: "Deactivate Entity",
              description: "Set EntityName as inactive. You'll need to activate it to use it again.",
              primaryLabel: "Yes, Deactivate",
              secondaryLabel: "Do not Deactivate",
              "onUpdate:visible": (v: boolean) => (open.value = v),
            }),
          ]);
      },
    }),
};
