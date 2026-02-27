import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/ui/button";
import {
  Dropdown,
  DropdownPanel,
  DropdownHeader,
  DropdownItem,
  DropdownDivider,
} from "@/components/ui/dropdown";

const meta: Meta<typeof Dropdown> = {
  title: "Zwing/Dropdown",
  component: Dropdown,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Otakgi6LqCzOpEzKkZS8Xx/Zwing-Console?node-id=534-25600",
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Dropdown>;

// ── Stories ────────────────────────────────────────────────────────────────

export const MenuDropdown: Story = {
  render: () => (
    <Dropdown trigger={<Button variant="secondary" size="md">Options ▾</Button>}>
      <DropdownItem>Option</DropdownItem>
      <DropdownItem>Option</DropdownItem>
      <DropdownItem>Option</DropdownItem>
      <DropdownItem>Option</DropdownItem>
      <DropdownItem>Option</DropdownItem>
    </Dropdown>
  ),
};

export const WithSections: Story = {
  render: () => (
    <Dropdown trigger={<Button variant="primary" size="md">Actions ▾</Button>}>
      <DropdownHeader>Group A</DropdownHeader>
      <DropdownItem count={12} showCount>Option with count</DropdownItem>
      <DropdownItem count={5} showCount>Another option</DropdownItem>
      <DropdownDivider />
      <DropdownHeader>Group B</DropdownHeader>
      <DropdownItem selected>Selected option</DropdownItem>
      <DropdownItem>Normal option</DropdownItem>
      <DropdownDivider />
      <DropdownItem hasSubmenu>Has submenu</DropdownItem>
    </Dropdown>
  ),
};

export const MenuPanel: Story = {
  render: () => (
    <DropdownPanel className="w-[200px]">
      <DropdownHeader>Option</DropdownHeader>
      <DropdownItem>Option</DropdownItem>
      <DropdownItem>Option</DropdownItem>
      <DropdownItem>Option</DropdownItem>
      <DropdownItem>Option</DropdownItem>
      <DropdownDivider />
      <DropdownItem selected>Option</DropdownItem>
      <DropdownItem count={12} showCount>Option</DropdownItem>
      <DropdownItem>Option</DropdownItem>
      <DropdownItem>Option</DropdownItem>
    </DropdownPanel>
  ),
};

export const AllItemStates: Story = {
  render: () => (
    <DropdownPanel className="w-[200px]">
      <DropdownHeader>Header label</DropdownHeader>
      <DropdownItem>Default item</DropdownItem>
      <DropdownItem selected>Selected item</DropdownItem>
      <DropdownItem count={12} showCount>With count badge</DropdownItem>
      <DropdownItem hasSubmenu>Has submenu →</DropdownItem>
      <DropdownDivider />
      <DropdownItem>After divider</DropdownItem>
    </DropdownPanel>
  ),
};
