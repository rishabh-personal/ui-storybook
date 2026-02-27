import type { Meta, StoryObj } from "@storybook/react";
import { Badge, type BadgeColor } from "@/components/ui/badge";

const COLORS: BadgeColor[] = [
  "grey", "teal", "cyan", "blue", "green",
  "indigo", "purple", "pink", "orange", "red", "yellow",
];

const meta: Meta<typeof Badge> = {
  title: "Zwing/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/Otakgi6LqCzOpEzKkZS8Xx/Zwing-Console?node-id=1523:19197",
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["label", "label-alt", "filter", "selection", "selection-active"],
    },
    color: { control: "select", options: COLORS },
    size:  { control: "select", options: ["sm", "md", "lg"] },
    children: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// ── Singles ───────────────────────────────────────────────────────────────────

export const Label: Story = {
  args: { variant: "label", color: "cyan", size: "md", children: "Badge" },
};

export const LabelAlt: Story = {
  name: "Label Alt (solid)",
  args: { variant: "label-alt", color: "cyan", size: "md", children: "Badge" },
};

export const Filter: Story = {
  args: { variant: "filter", color: "cyan", size: "md", children: "Badge" },
};

export const FilterDismissible: Story = {
  name: "Filter (dismissible)",
  render: () => (
    <Badge variant="filter" color="cyan" size="md" onRemove={() => alert("removed")}>
      Badge
    </Badge>
  ),
};

export const Selection: Story = {
  args: { variant: "selection", size: "md", children: "Badge" },
};

export const SelectionActive: Story = {
  name: "Selection Active",
  args: { variant: "selection-active", size: "md", children: "Badge" },
};

// ── All label colors ──────────────────────────────────────────────────────────

export const AllColors: Story = {
  name: "Label — All Colors",
  render: () => (
    <div className="flex flex-col gap-3">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size} className="flex flex-wrap gap-2 items-center">
          <span className="w-6 text-xs text-gray-400 font-mono">{size}</span>
          {COLORS.map((color) => (
            <Badge key={color} variant="label" color={color} size={size}>{color}</Badge>
          ))}
        </div>
      ))}
    </div>
  ),
};

export const AllAltColors: Story = {
  name: "Label Alt — All Colors",
  render: () => (
    <div className="flex flex-col gap-3">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size} className="flex flex-wrap gap-2 items-center">
          <span className="w-6 text-xs text-gray-400 font-mono">{size}</span>
          {COLORS.map((color) => (
            <Badge key={color} variant="label-alt" color={color} size={size}>{color}</Badge>
          ))}
        </div>
      ))}
    </div>
  ),
};

export const AllVariants: Story = {
  name: "All Variants",
  render: () => (
    <div className="flex flex-col gap-4">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size} className="flex flex-wrap gap-2 items-center">
          <span className="w-6 text-xs text-gray-400 font-mono">{size}</span>
          <Badge variant="label"            color="cyan" size={size}>Label</Badge>
          <Badge variant="label-alt"        color="cyan" size={size}>Label Alt</Badge>
          <Badge variant="filter"           color="teal" size={size}>Filter</Badge>
          <Badge variant="filter"           color="cyan" size={size} onRemove={() => {}}>Filter ×</Badge>
          <Badge variant="selection"        size={size}>Selection</Badge>
          <Badge variant="selection-active" size={size}>Active</Badge>
        </div>
      ))}
    </div>
  ),
};
