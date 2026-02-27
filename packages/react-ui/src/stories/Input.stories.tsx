import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "@/components/ui/input";

const meta: Meta<typeof Input> = {
  title: "UI/Input",
  component: Input,
  tags: ["autodocs"],
  argTypes: {
    placeholder: { control: "text" },
    disabled: { control: "boolean" },
    type: {
      control: "select",
      options: ["text", "email", "password", "number", "search"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { placeholder: "Enter text...", type: "text" },
};

export const Email: Story = {
  args: { placeholder: "you@example.com", type: "email" },
};

export const Password: Story = {
  args: { placeholder: "Password", type: "password" },
};

export const Disabled: Story = {
  args: { placeholder: "Disabled input", disabled: true },
};
