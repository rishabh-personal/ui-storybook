import type { Meta, StoryObj } from "@storybook/vue3";
import { defineComponent, h } from "vue";
import ZwingButton from "../components/base/ZwingButton.vue";
import ZwingBadge from "../components/base/ZwingBadge.vue";
import ZwingStatCard from "../components/base/ZwingStatCard.vue";

// ─── Button ──────────────────────────────────────────────────────────────────

const buttonMeta: Meta<typeof ZwingButton> = {
  title: "Base/ZwingButton",
  component: ZwingButton,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "primary-subdued", "secondary", "tertiary", "danger", "accent"],
    },
    size: { control: "select", options: ["sm", "md", "lg"] },
    disabled: { control: "boolean" },
  },
};
export default buttonMeta;

export const AllVariants: StoryObj<typeof ZwingButton> = {
  render: () =>
    defineComponent({
      setup() {
        return () =>
          h("div", { style: "display:flex;flex-wrap:wrap;gap:12px;padding:24px;background:#f8f9fa;" }, [
            (["primary", "primary-subdued", "secondary", "tertiary", "danger", "accent"] as const).flatMap(
              (variant) =>
                (["sm", "md", "lg"] as const).map((size) =>
                  h(ZwingButton, { variant, size }, () => `${variant} ${size}`)
                )
            ),
          ]);
      },
    }),
};

export const Primary: StoryObj<typeof ZwingButton> = {
  args: { variant: "primary", size: "lg" },
  render: (args) =>
    defineComponent({ setup: () => () => h(ZwingButton, args, () => "Primary Button") }),
};

export const Disabled: StoryObj<typeof ZwingButton> = {
  args: { variant: "primary", size: "lg", disabled: true },
  render: (args) =>
    defineComponent({ setup: () => () => h(ZwingButton, args, () => "Disabled Button") }),
};

// ─── Badge ───────────────────────────────────────────────────────────────────

export const BadgeAllColors: StoryObj = {
  render: () =>
    defineComponent({
      setup() {
        const colors = ["teal", "purple", "neutral", "green", "red", "orange", "yellow", "pink", "blue", "indigo"] as const;
        return () =>
          h("div", { style: "padding:24px;background:#f8f9fa;" }, [
            h("div", { style: "display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;" }, [
              colors.map((c) =>
                h(ZwingBadge, { color: c, badgeStyle: "subtle" }, () => c)
              ),
            ]),
            h("div", { style: "display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;" }, [
              colors.map((c) =>
                h(ZwingBadge, { color: c, badgeStyle: "solid" }, () => c)
              ),
            ]),
            h("div", { style: "display:flex;flex-wrap:wrap;gap:8px;" }, [
              colors.map((c) =>
                h(ZwingBadge, { color: c, badgeStyle: "outline" }, () => c)
              ),
            ]),
          ]);
      },
    }),
};

export const BadgeDismissible: StoryObj = {
  render: () =>
    defineComponent({
      setup() {
        return () =>
          h("div", { style: "padding:24px;display:flex;gap:8px;" }, [
            h(ZwingBadge, { color: "teal", badgeStyle: "subtle", dismissible: true }, () => "Dismissible"),
            h(ZwingBadge, { color: "purple", badgeStyle: "solid", dismissible: true }, () => "Remove me"),
          ]);
      },
    }),
};

// ─── Stat Card ───────────────────────────────────────────────────────────────

export const StatCards: StoryObj = {
  render: () =>
    defineComponent({
      setup() {
        return () =>
          h("div", { style: "display:flex;gap:16px;padding:24px;background:#f8f9fa;flex-wrap:wrap;" }, [
            h(ZwingStatCard, { label: "Total Apps", value: "1,284", trend: "up", trendLabel: "+12%", status: "check" }),
            h(ZwingStatCard, { label: "Active Connectors", value: "43", trend: "down", trendLabel: "-3%", status: "alert" }),
            h(ZwingStatCard, { label: "Events Today", value: "9,302", status: "none" }),
            h(ZwingStatCard, { label: "Failed Jobs", value: "7", trend: "down", trendLabel: "-18%", status: "check", linkText: "View details" }),
          ]);
      },
    }),
};
