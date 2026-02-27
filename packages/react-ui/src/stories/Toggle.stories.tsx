import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Toggle } from "@/components/ui/toggle";

const meta: Meta<typeof Toggle> = {
  title: "Zwing/Toggle",
  component: Toggle,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Otakgi6LqCzOpEzKkZS8Xx/Zwing-Console?node-id=358-30671",
    },
  },
  tags: ["autodocs"],
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    checked: { control: "boolean" },
    disabled: { control: "boolean" },
    showLabel: { control: "boolean" },
    labelOff: { control: "text" },
    labelOn: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof Toggle>;

// ── Stories ────────────────────────────────────────────────────────────────

export const Default: Story = {
  args: { size: "lg", checked: false, labelOff: "Toggle Off", labelOn: "Toggle On", showLabel: true },
};

export const Checked: Story = {
  args: { size: "lg", checked: true, labelOff: "Toggle Off", labelOn: "Toggle On", showLabel: true },
};

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Toggle size="lg" checked={false} disabled labelOff="Disabled Off" />
      <Toggle size="lg" checked={true}  disabled labelOn="Disabled On" />
    </div>
  ),
};

export const NoLabel: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Toggle size="lg" defaultChecked={false} showLabel={false} />
      <Toggle size="lg" defaultChecked={true}  showLabel={false} />
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {(["lg", "md", "sm"] as const).map((size) => (
        <div key={size} className="flex items-center gap-6">
          <span className="w-8 text-xs text-[#495057] font-mono">{size}</span>
          <Toggle size={size} defaultChecked={false} />
          <Toggle size={size} defaultChecked={true} />
          <Toggle size={size} defaultChecked={false} showLabel={false} />
          <Toggle size={size} defaultChecked={true}  showLabel={false} />
        </div>
      ))}
    </div>
  ),
};

export const Interactive: Story = {
  render: () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [checked, setChecked] = useState(false);
    return (
      <div className="flex flex-col items-center gap-4">
        <Toggle
          size="lg"
          checked={checked}
          onCheckedChange={setChecked}
          labelOff="Feature disabled"
          labelOn="Feature enabled"
        />
        <p className="text-sm text-[#495057]">State: {checked ? "ON" : "OFF"}</p>
      </div>
    );
  },
};
