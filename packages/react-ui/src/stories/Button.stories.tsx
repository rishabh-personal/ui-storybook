import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/ui/button";

const meta: Meta<typeof Button> = {
  title: "Zwing/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/Otakgi6LqCzOpEzKkZS8Xx/Zwing-Console?node-id=1493:163717",
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "primary-subdued", "secondary", "tertiary", "danger", "accent"],
      description: "Visual style matching Zwing design system",
      table: {
        defaultValue: { summary: "primary" },
      },
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "sm=28px · md=32px · lg=40px",
      table: {
        defaultValue: { summary: "lg" },
      },
    },
    disabled: {
      control: "boolean",
    },
    children: {
      control: "text",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// ── Single variants ────────────────────────────────────────────────────────

export const Primary: Story = {
  args: { children: "Button", variant: "primary", size: "lg" },
};

export const PrimarySubdued: Story = {
  name: "Primary Subdued",
  args: { children: "Button", variant: "primary-subdued", size: "lg" },
};

export const Secondary: Story = {
  args: { children: "Button", variant: "secondary", size: "lg" },
};

export const Tertiary: Story = {
  args: { children: "Button", variant: "tertiary", size: "lg" },
};

export const Danger: Story = {
  args: { children: "Button", variant: "danger", size: "lg" },
};

export const Accent: Story = {
  args: { children: "Button", variant: "accent", size: "lg" },
};

export const Disabled: Story = {
  args: { children: "Button", variant: "primary", size: "lg", disabled: true },
};

// ── Size comparison ────────────────────────────────────────────────────────

export const Sizes: Story = {
  name: "All Sizes",
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};

// ── All variants grid (matches Figma screenshot) ───────────────────────────

export const AllVariants: Story = {
  name: "All Variants",
  render: () => (
    <div className="flex flex-col gap-4">
      {(["primary", "primary-subdued", "secondary", "tertiary", "danger", "accent"] as const).map(
        (variant) => (
          <div key={variant} className="flex flex-wrap items-center gap-3">
            <span className="w-36 text-xs text-gray-500 font-mono">{variant}</span>
            <Button variant={variant} size="sm">Button</Button>
            <Button variant={variant} size="md">Button</Button>
            <Button variant={variant} size="lg">Button</Button>
            <Button variant={variant} size="lg" disabled>Button</Button>
          </div>
        )
      )}
    </div>
  ),
};
