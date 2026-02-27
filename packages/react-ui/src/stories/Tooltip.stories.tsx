import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipProvider,
  TooltipRoot,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";

const meta: Meta<typeof Tooltip> = {
  title: "Zwing/Tooltip",
  component: Tooltip,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Otakgi6LqCzOpEzKkZS8Xx/Zwing-Console?node-id=8265-8326",
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

// ── Stories ────────────────────────────────────────────────────────────────

export const Top: Story = {
  render: () => (
    <Tooltip content="Hello, nice to meet you." side="top">
      <Button variant="secondary" size="md">Hover me (top)</Button>
    </Tooltip>
  ),
};

export const Bottom: Story = {
  render: () => (
    <Tooltip content="Hello, nice to meet you." side="bottom">
      <Button variant="secondary" size="md">Hover me (bottom)</Button>
    </Tooltip>
  ),
};

export const Left: Story = {
  render: () => (
    <Tooltip content="Hello, nice to meet you." side="left">
      <Button variant="secondary" size="md">Hover me (left)</Button>
    </Tooltip>
  ),
};

export const Right: Story = {
  render: () => (
    <Tooltip content="Hello, nice to meet you." side="right">
      <Button variant="secondary" size="md">Hover me (right)</Button>
    </Tooltip>
  ),
};

export const AllSides: Story = {
  render: () => (
    <TooltipProvider delayDuration={0}>
      <div className="grid grid-cols-2 gap-8 p-16">
        {(["top", "bottom", "left", "right"] as const).map((side) => (
          <TooltipRoot key={side} defaultOpen>
            <TooltipTrigger asChild>
              <Button variant="secondary" size="md">{side}</Button>
            </TooltipTrigger>
            <TooltipContent side={side}>
              Hello, nice to meet you.
            </TooltipContent>
          </TooltipRoot>
        ))}
      </div>
    </TooltipProvider>
  ),
};

export const LongText: Story = {
  render: () => (
    <Tooltip
      content="Hello, nice to meet you. My name is tooltip and I can hold longer text too."
      side="top"
    >
      <Button variant="secondary" size="md">Long tooltip</Button>
    </Tooltip>
  ),
};
