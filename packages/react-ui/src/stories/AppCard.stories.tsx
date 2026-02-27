import type { Meta, StoryObj } from "@storybook/react";
import { AppCard, DataCard, AttachmentCard } from "@/components/ui/app-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const meta: Meta = {
  title: "Zwing/Cards",
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Otakgi6LqCzOpEzKkZS8Xx/Zwing-Console?node-id=1212-25651",
    },
  },
  tags: ["autodocs"],
};

export default meta;

// ── AppCard ────────────────────────────────────────────────────────────────────

export const AppCardDefault: StoryObj = {
  name: "AppCard / Default",
  render: () => (
    <div className="w-[320px]">
      <AppCard
        name="Loyalty Program"
        description="Reward your customers with points and exclusive offers to drive repeat purchases."
      />
    </div>
  ),
};

export const AppCardWithBadge: StoryObj = {
  name: "AppCard / With Badge",
  render: () => (
    <div className="w-[320px]">
      <AppCard
        name="POS Integration"
        description="Connect your point-of-sale system for real-time inventory sync."
        badge={<Badge variant="label" color="green" size="sm">Active</Badge>}
      />
    </div>
  ),
};

export const AppCardWithAction: StoryObj = {
  name: "AppCard / With Action",
  render: () => (
    <div className="w-[320px]">
      <AppCard
        name="SMS Notifications"
        description="Send automated order updates and promotional messages to customers."
        action={<Button variant="primary" size="sm">Configure</Button>}
        iconBg="bg-[#8540f5]"
      />
    </div>
  ),
};

export const AppCardGrid: StoryObj = {
  name: "AppCard / Grid",
  render: () => (
    <div className="grid grid-cols-2 gap-4 w-[660px]">
      {[
        { name: "Loyalty", description: "Reward customers with points.", iconBg: "bg-[#0dcaf0]" },
        { name: "Analytics", description: "Track sales and performance.", iconBg: "bg-[#8540f5]" },
        { name: "Inventory", description: "Manage stock and alerts.", iconBg: "bg-[#fd7e14]" },
        { name: "Payments", description: "Accept multiple payment modes.", iconBg: "bg-[#28a745]" },
      ].map((c) => (
        <AppCard key={c.name} name={c.name} description={c.description} iconBg={c.iconBg} onClick={() => {}} />
      ))}
    </div>
  ),
};

// ── DataCard ───────────────────────────────────────────────────────────────────

export const DataCardDefault: StoryObj = {
  name: "DataCard / Default",
  render: () => (
    <div className="w-[200px]">
      <DataCard label="Total Revenue" value="₹1,24,530" trend={12.4} transactions={342} />
    </div>
  ),
};

export const DataCardNegativeTrend: StoryObj = {
  name: "DataCard / Negative Trend",
  render: () => (
    <div className="w-[200px]">
      <DataCard label="Returns" value="₹8,200" trend={-5.2} transactions={18} />
    </div>
  ),
};

export const DataCardRow: StoryObj = {
  name: "DataCard / Row",
  render: () => (
    <div className="flex gap-4">
      <DataCard label="Total Sales" value="₹2,45,780" trend={8.3} transactions={512} />
      <DataCard label="Orders" value="1,204" trend={3.1} transactions={1204} />
      <DataCard label="Returns" value="₹14,200" trend={-2.8} transactions={31} />
      <DataCard label="Customers" value="8,730" trend={15.6} transactions={8730} />
    </div>
  ),
};

// ── AttachmentCard ─────────────────────────────────────────────────────────────

export const AttachmentCards: StoryObj = {
  name: "AttachmentCard / Grid",
  render: () => (
    <div className="grid grid-cols-3 gap-3 w-[360px]">
      <AttachmentCard name="front-view.jpg" size="1.2 MB" />
      <AttachmentCard name="back-view.jpg" size="980 KB" />
      <AttachmentCard name="detail.png" size="760 KB" />
    </div>
  ),
};
