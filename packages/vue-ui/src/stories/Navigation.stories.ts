import type { Meta, StoryObj } from "@storybook/vue3";
import { defineComponent, h, ref } from "vue";
import ZwingTabs from "../components/navigation/ZwingTabs.vue";

import "@syncfusion/ej2-base/styles/material3.css";
import "@syncfusion/ej2-navigations/styles/material3.css";

const meta: Meta = {
  title: "Navigation",
};
export default meta;

export const TabsDefault: StoryObj = {
  render: () =>
    defineComponent({
      setup() {
        const items = [
          { header: "Apps", count: 12 },
          { header: "Connectors", count: 43 },
          { header: "Events", count: 302 },
          { header: "Templates", count: 5 },
        ];
        const selected = ref(0);
        return () =>
          h("div", { style: "padding:32px;max-width:700px;" }, [
            h(ZwingTabs, {
              items,
              selectedIndex: selected.value,
              onSelect: (i: number) => (selected.value = i),
            }, {
              "tab-0": () => h("p", "Apps content — list of connected apps."),
              "tab-1": () => h("p", "Connectors content — available connectors."),
              "tab-2": () => h("p", "Events content — recent events."),
              "tab-3": () => h("p", "Templates content — available templates."),
            }),
          ]);
      },
    }),
};

export const TabsWithoutCount: StoryObj = {
  render: () =>
    defineComponent({
      setup() {
        const items = [
          { header: "Overview" },
          { header: "Settings" },
          { header: "Logs" },
        ];
        return () =>
          h("div", { style: "padding:32px;max-width:500px;" }, [
            h(ZwingTabs, { items, showCount: false }, {
              "tab-0": () => h("p", "Overview panel."),
              "tab-1": () => h("p", "Settings panel."),
              "tab-2": () => h("p", "Logs panel."),
            }),
          ]);
      },
    }),
};
