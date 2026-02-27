import type { Meta, StoryObj } from "@storybook/react";
import { Radio, RadioGroup, Checkbox, CheckboxGroup } from "@/components/ui/selection";

const meta: Meta = {
  title: "Zwing/Selection",
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Otakgi6LqCzOpEzKkZS8Xx/Zwing-Console?node-id=333-24277",
    },
  },
  tags: ["autodocs"],
};

export default meta;

// ── Radio ──────────────────────────────────────────────────────────────────────

export const RadioDefault: StoryObj = {
  name: "Radio / Default",
  render: () => (
    <div className="flex flex-col gap-3">
      <Radio label="Unselected" />
      <Radio label="Selected" defaultChecked />
      <Radio label="Disabled" disabled />
      <Radio label="Disabled + Checked" disabled defaultChecked />
    </div>
  ),
};

export const RadioGroupStory: StoryObj = {
  name: "Radio / Group",
  render: () => (
    <RadioGroup
      defaultValue="option2"
      name="demo"
      options={[
        { value: "option1", label: "Option 1" },
        { value: "option2", label: "Option 2" },
        { value: "option3", label: "Option 3" },
        { value: "option4", label: "Option 4 (disabled)", disabled: true },
      ]}
    />
  ),
};

// ── Checkbox ───────────────────────────────────────────────────────────────────

export const CheckboxDefault: StoryObj = {
  name: "Checkbox / Default",
  render: () => (
    <div className="flex flex-col gap-3">
      <Checkbox label="Unchecked" />
      <Checkbox label="Checked" defaultChecked />
      <Checkbox label="Indeterminate" checked="indeterminate" />
      <Checkbox label="Disabled" disabled />
      <Checkbox label="Disabled + Checked" disabled defaultChecked />
    </div>
  ),
};

export const CheckboxGroupStory: StoryObj = {
  name: "Checkbox / Group",
  render: () => (
    <CheckboxGroup
      label="Permissions"
      defaultValue={["read", "write"]}
      options={[
        { value: "read",   label: "Read" },
        { value: "write",  label: "Write" },
        { value: "delete", label: "Delete" },
        { value: "admin",  label: "Admin (disabled)", disabled: true },
      ]}
    />
  ),
};

export const AllStates: StoryObj = {
  name: "All States",
  render: () => (
    <div className="flex gap-12">
      <div>
        <p className="text-xs font-semibold text-[#495057] uppercase tracking-wide mb-3">Radio</p>
        <div className="flex flex-col gap-3">
          <Radio label="Default" />
          <Radio label="Selected" defaultChecked />
          <Radio label="Disabled" disabled />
        </div>
      </div>
      <div>
        <p className="text-xs font-semibold text-[#495057] uppercase tracking-wide mb-3">Checkbox</p>
        <div className="flex flex-col gap-3">
          <Checkbox label="Unchecked" />
          <Checkbox label="Checked" defaultChecked />
          <Checkbox label="Indeterminate" checked="indeterminate" />
          <Checkbox label="Disabled" disabled />
        </div>
      </div>
    </div>
  ),
};
