import type { Meta, StoryObj } from "@storybook/react";
import { InfoSection } from "@/components/ui/info-section";

const meta: Meta<typeof InfoSection> = {
  title: "Zwing/InfoSection",
  component: InfoSection,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Otakgi6LqCzOpEzKkZS8Xx/Zwing-Console?node-id=930-120457",
    },
  },
  tags: ["autodocs"],
  args: {
    label: "Heading",
    description: "Description goes here for additional information",
    linkText: "Link to somewhere",
    href: "#",
    showLink: true,
  },
};

export default meta;
type Story = StoryObj<typeof InfoSection>;

// ── Stories ────────────────────────────────────────────────────────────────────

export const Info: Story = {
  args: { variant: "info" },
};

export const Success: Story = {
  args: {
    variant: "success",
    label: "Success",
    description: "The operation was completed successfully.",
    linkText: "View details",
  },
};

export const Danger: Story = {
  args: {
    variant: "danger",
    label: "Warning",
    description: "This action cannot be undone. Please review before continuing.",
    linkText: "Learn more",
  },
};

export const AllVariants: Story = {
  name: "All Variants",
  render: () => (
    <div className="flex flex-col gap-3 w-[480px]">
      <InfoSection
        variant="info"
        label="Info"
        description="Informational message with additional context shown here."
        showLink
        linkText="Learn more"
      />
      <InfoSection
        variant="success"
        label="Success"
        description="The operation completed successfully."
        showLink
        linkText="View details"
      />
      <InfoSection
        variant="danger"
        label="Warning"
        description="This action cannot be undone. Please review before continuing."
        showLink
        linkText="See impact"
      />
    </div>
  ),
};

export const NoLink: Story = {
  name: "No Link",
  args: {
    variant: "info",
    showLink: false,
    description: "A simple info banner without an action link.",
  },
};
