import type { Meta, StoryObj } from "@storybook/react";
import { TextInput, InputStepper, DisplayField, DataLink } from "@/components/ui/data-field";
import { Badge } from "@/components/ui/badge";

const meta: Meta = {
  title: "Zwing/Data Fields",
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Otakgi6LqCzOpEzKkZS8Xx/Zwing-Console?node-id=321-13605",
    },
  },
  tags: ["autodocs"],
};

export default meta;

// ── TextInput ─────────────────────────────────────────────────────────────────

function ScanIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <rect x="1" y="3" width="1.5" height="8" fill="currentColor" />
      <rect x="4" y="3" width="0.75" height="8" fill="currentColor" />
      <rect x="6" y="3" width="1.5" height="8" fill="currentColor" />
      <rect x="9" y="3" width="0.75" height="8" fill="currentColor" />
      <rect x="11" y="3" width="1.5" height="8" fill="currentColor" />
    </svg>
  );
}

export const InputDefault: StoryObj = {
  name: "TextInput / All States",
  render: () => (
    <div className="grid grid-cols-4 gap-4 w-[800px]">
      <TextInput label="Label" required placeholder="Placeholder" size="lg" icon={<ScanIcon />} />
      <TextInput label="Label" required placeholder="Placeholder" size="lg" icon={<ScanIcon />} defaultValue="Placeholder" />
      <TextInput label="Label" required placeholder="Placeholder" size="lg" icon={<ScanIcon />} error="This field is required." />
      <TextInput label="Label" required placeholder="Placeholder" size="lg" icon={<ScanIcon />} disabled />

      <TextInput label="Label" required placeholder="Placeholder" size="md" icon={<ScanIcon />} />
      <TextInput label="Label" required placeholder="Placeholder" size="md" icon={<ScanIcon />} defaultValue="Placeholder" />
      <TextInput label="Label" required placeholder="Placeholder" size="md" icon={<ScanIcon />} error="This field is required." />
      <TextInput label="Label" required placeholder="Placeholder" size="md" icon={<ScanIcon />} disabled />

      <TextInput label="Label" required placeholder="Placeholder" size="sm" icon={<ScanIcon />} />
      <TextInput label="Label" required placeholder="Placeholder" size="sm" icon={<ScanIcon />} defaultValue="Placeholder" />
      <TextInput label="Label" required placeholder="Placeholder" size="sm" icon={<ScanIcon />} error="This field is required." />
      <TextInput label="Label" required placeholder="Placeholder" size="sm" icon={<ScanIcon />} disabled />
    </div>
  ),
};

export const InputFilled: StoryObj = {
  name: "TextInput / Filled Variant",
  render: () => (
    <div className="grid grid-cols-4 gap-4 w-[800px]">
      <TextInput label="Label" required placeholder="Placeholder" size="lg" filled icon={<ScanIcon />} />
      <TextInput label="Label" required placeholder="Placeholder" size="lg" filled icon={<ScanIcon />} defaultValue="Placeholder" />
      <TextInput label="Label" required placeholder="Placeholder" size="lg" filled icon={<ScanIcon />} error="This field is required." />
      <TextInput label="Label" required placeholder="Placeholder" size="lg" filled icon={<ScanIcon />} disabled />
    </div>
  ),
};

export const InputSizes: StoryObj = {
  name: "TextInput / Sizes",
  render: () => (
    <div className="flex flex-col gap-4 w-[280px]">
      <TextInput label="Large" placeholder="Placeholder" size="lg" />
      <TextInput label="Medium" placeholder="Placeholder" size="md" />
      <TextInput label="Small" placeholder="Placeholder" size="sm" />
    </div>
  ),
};

// ── InputStepper ──────────────────────────────────────────────────────────────

export const StepperDefault: StoryObj = {
  name: "InputStepper / All States",
  render: () => (
    <div className="grid grid-cols-3 gap-4 w-[520px]">
      <InputStepper label="Label" required size="md" defaultValue={0} />
      <InputStepper label="Label" required size="md" defaultValue={0} error="This field is required." />
      <InputStepper label="Label" required size="md" defaultValue={0} disabled />

      <InputStepper label="Label" required size="sm" defaultValue={0} />
      <InputStepper label="Label" required size="sm" defaultValue={0} error="This field is required." />
      <InputStepper label="Label" required size="sm" defaultValue={0} disabled />
    </div>
  ),
};

export const StepperInteractive: StoryObj = {
  name: "InputStepper / Interactive",
  render: () => (
    <div className="flex flex-col gap-4 w-[240px]">
      <InputStepper label="Quantity" size="md" defaultValue={5} min={0} max={100} />
      <InputStepper label="Weight (g)" size="sm" defaultValue={250} min={0} max={9999} step={50} />
    </div>
  ),
};

// ── DisplayField ──────────────────────────────────────────────────────────────

export const DisplayFieldDefault: StoryObj = {
  name: "DisplayField / All Types",
  render: () => (
    <div className="grid grid-cols-3 gap-6 w-[600px]">
      {/* lg */}
      <DisplayField label="Label" value="DisplayText" size="lg" />
      <DisplayField
        label="Label"
        size="lg"
        value={
          <div className="flex flex-wrap gap-1 mt-0.5">
            <Badge variant="label" color="blue" size="sm">Badge</Badge>
            <Badge variant="label" color="teal" size="sm">Badge</Badge>
            <Badge variant="label" color="green" size="sm">Badge</Badge>
          </div>
        }
      />
      <DisplayField
        label="Label"
        size="lg"
        value={
          <Badge variant="label" color="green" size="sm">● Active</Badge>
        }
      />
      <DisplayField
        label="Label"
        size="lg"
        value={<DataLink href="#">path ↗</DataLink>}
      />
      <DisplayField label="Label" size="lg" value="" />

      {/* md */}
      <DisplayField label="Label" value="DisplayText" size="md" />
      <DisplayField
        label="Label"
        size="md"
        value={
          <div className="flex flex-wrap gap-1 mt-0.5">
            <Badge variant="label" color="blue" size="sm">Badge</Badge>
            <Badge variant="label" color="teal" size="sm">Badge</Badge>
          </div>
        }
      />
      <DisplayField
        label="Label"
        size="md"
        value={<DataLink href="#">path ↗</DataLink>}
      />
    </div>
  ),
};

// ── DataLink ──────────────────────────────────────────────────────────────────

export const LinkStory: StoryObj = {
  name: "DataLink / All Sizes & States",
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-6">
        <span className="text-xs text-[#6c757d] w-8">lg</span>
        <DataLink size="lg" href="#">path</DataLink>
        <DataLink size="lg" href="#">path</DataLink>
        <DataLink size="lg" href="#" className="underline">path</DataLink>
        <DataLink size="lg" disabled>path</DataLink>
      </div>
      <div className="flex items-center gap-6">
        <span className="text-xs text-[#6c757d] w-8">md</span>
        <DataLink size="md" href="#">path</DataLink>
        <DataLink size="md" href="#">path</DataLink>
        <DataLink size="md" href="#" className="underline">path</DataLink>
        <DataLink size="md" disabled>path</DataLink>
      </div>
      <div className="flex items-center gap-6">
        <span className="text-xs text-[#6c757d] w-8">sm</span>
        <DataLink size="sm" href="#">path</DataLink>
        <DataLink size="sm" href="#">path</DataLink>
        <DataLink size="sm" href="#" className="underline">path</DataLink>
        <DataLink size="sm" disabled>path</DataLink>
      </div>
    </div>
  ),
};
