import type { Meta, StoryObj } from "@storybook/react";
import { Tabs, TabList, Tab, TabPanel } from "@/components/ui/tabs";

const meta: Meta<typeof Tabs> = {
  title: "Zwing/Tabs",
  component: Tabs,
  parameters: {
    layout: "padded",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Otakgi6LqCzOpEzKkZS8Xx/Zwing-Console?node-id=505-17102",
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Tabs>;

// ── Stories ────────────────────────────────────────────────────────────────

export const Default: Story = {
  render: () => (
    <Tabs defaultTab="orders" size="md">
      <TabList>
        <Tab id="orders" label="Orders" />
        <Tab id="invoices" label="Invoices" />
        <Tab id="returns" label="Returns" />
        <Tab id="reports" label="Reports" />
      </TabList>
      <TabPanel id="orders">
        <p className="text-sm text-[#495057]">Orders content panel</p>
      </TabPanel>
      <TabPanel id="invoices">
        <p className="text-sm text-[#495057]">Invoices content panel</p>
      </TabPanel>
      <TabPanel id="returns">
        <p className="text-sm text-[#495057]">Returns content panel</p>
      </TabPanel>
      <TabPanel id="reports">
        <p className="text-sm text-[#495057]">Reports content panel</p>
      </TabPanel>
    </Tabs>
  ),
};

export const WithCount: Story = {
  render: () => (
    <Tabs defaultTab="all" size="md">
      <TabList>
        <Tab id="all"    label="Tab Name" count={12} showCount />
        <Tab id="active" label="Tab Name" count={12} showCount />
        <Tab id="done"   label="Tab Name" count={12} showCount />
        <Tab id="draft"  label="Tab Name" count={12} showCount />
      </TabList>
      <TabPanel id="all">
        <p className="text-sm text-[#495057]">All items</p>
      </TabPanel>
      <TabPanel id="active">
        <p className="text-sm text-[#495057]">Active items</p>
      </TabPanel>
      <TabPanel id="done">
        <p className="text-sm text-[#495057]">Completed items</p>
      </TabPanel>
      <TabPanel id="draft">
        <p className="text-sm text-[#495057]">Draft items</p>
      </TabPanel>
    </Tabs>
  ),
};

export const SizeLg: Story = {
  render: () => (
    <Tabs defaultTab="orders" size="lg">
      <TabList>
        <Tab id="orders"   label="Tab Name" count={12} showCount />
        <Tab id="invoices" label="Tab Name" count={12} showCount />
        <Tab id="returns"  label="Tab Name" count={12} showCount />
        <Tab id="reports"  label="Tab Name" count={12} showCount />
      </TabList>
      <TabPanel id="orders">
        <p className="text-sm text-[#495057]">Orders content</p>
      </TabPanel>
      <TabPanel id="invoices">
        <p className="text-sm text-[#495057]">Invoices content</p>
      </TabPanel>
      <TabPanel id="returns">
        <p className="text-sm text-[#495057]">Returns content</p>
      </TabPanel>
      <TabPanel id="reports">
        <p className="text-sm text-[#495057]">Reports content</p>
      </TabPanel>
    </Tabs>
  ),
};

export const BothSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <div>
        <p className="text-xs font-mono text-[#495057] mb-2">md</p>
        <Tabs defaultTab="t1" size="md">
          <TabList>
            <Tab id="t1" label="Tab Name" count={12} showCount />
            <Tab id="t2" label="Tab Name" count={12} showCount />
            <Tab id="t3" label="Tab Name" count={12} showCount />
          </TabList>
        </Tabs>
      </div>
      <div>
        <p className="text-xs font-mono text-[#495057] mb-2">lg</p>
        <Tabs defaultTab="t1" size="lg">
          <TabList>
            <Tab id="t1" label="Tab Name" count={12} showCount />
            <Tab id="t2" label="Tab Name" count={12} showCount />
            <Tab id="t3" label="Tab Name" count={12} showCount />
          </TabList>
        </Tabs>
      </div>
    </div>
  ),
};
