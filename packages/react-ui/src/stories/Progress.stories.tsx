import type { Meta, StoryObj } from "@storybook/react";
import { Progress } from "@/components/ui/progress";

const meta: Meta<typeof Progress> = {
  title: "Zwing/Progress",
  component: Progress,
  parameters: {
    layout: "padded",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Otakgi6LqCzOpEzKkZS8Xx/Zwing-Console?node-id=1114-123256",
    },
  },
  tags: ["autodocs"],
  argTypes: {
    value: { control: { type: "range", min: 0, max: 100 } },
    label: { control: "text" },
    description: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof Progress>;

// ── Stories ────────────────────────────────────────────────────────────────

export const Default: Story = {
  args: {
    value: 50,
    label: "Checking products to import",
    description: "Any information of note can be displayed here",
  },
};

export const AllStages: Story = {
  render: () => (
    <div className="flex flex-col gap-6 w-[300px]">
      <Progress
        value={5}
        label="Checking products to import"
        description="Any information of note can be displayed here"
      />
      <Progress
        value={50}
        label="Adding products to transaction"
        description="Any information of note can be displayed here"
      />
      <Progress
        value={100}
        label="Finalising import"
        description="Any information of note can be displayed here"
      />
    </div>
  ),
};

export const NoDescription: Story = {
  args: {
    value: 65,
    label: "Processing items",
  },
};

export const Interactive: Story = {
  args: {
    value: 30,
    label: "Upload progress",
    description: "Uploading file to server…",
  },
};
