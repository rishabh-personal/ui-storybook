import type { Meta, StoryObj } from "@storybook/react";
import { SearchBar } from "@/components/ui/search-bar";

const meta: Meta<typeof SearchBar> = {
  title: "Zwing/SearchBar",
  component: SearchBar,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Otakgi6LqCzOpEzKkZS8Xx/Zwing-Console?node-id=1216-125205",
    },
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-[560px]">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SearchBar>;

// ── Stories ────────────────────────────────────────────────────────────────────

export const SearchMode: Story = {
  name: "Search Mode",
  args: {
    mode: "search",
    showAutoSwitch: true,
  },
};

export const ScanMode: Story = {
  name: "Scan Mode",
  args: {
    mode: "scan",
    showAutoSwitch: true,
  },
};

export const WithValue: Story = {
  name: "With Value (Active)",
  args: {
    mode: "search",
    defaultValue: "Nike Air Max 97",
    showAutoSwitch: true,
  },
};

export const NoAutoSwitch: Story = {
  name: "No Auto-switch",
  args: {
    mode: "search",
    showAutoSwitch: false,
    placeholder: "Search products…",
  },
};

export const BothModes: Story = {
  name: "Both Modes",
  render: () => (
    <div className="flex flex-col gap-4 w-[560px]">
      <SearchBar mode="search" showAutoSwitch />
      <SearchBar mode="scan" showAutoSwitch />
    </div>
  ),
};
