import type { Meta, StoryObj } from "@storybook/react";
import { ImagePlaceholder, EmptyState } from "@/components/ui/placeholder";
import { Button } from "@/components/ui/button";

const meta: Meta = {
  title: "Zwing/Placeholder",
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Otakgi6LqCzOpEzKkZS8Xx/Zwing-Console?node-id=4167-20507",
    },
  },
  tags: ["autodocs"],
};

export default meta;

// ── Stories ────────────────────────────────────────────────────────────────────

export const AllVariants: StoryObj = {
  name: "Image Placeholders / Variants",
  render: () => (
    <div className="flex flex-wrap gap-6 items-end">
      {(["product", "file", "user", "apparel"] as const).map((variant) => (
        <div key={variant} className="flex flex-col items-center gap-2">
          <ImagePlaceholder variant={variant} color="teal" size={80} />
          <p className="text-xs text-[#495057] font-mono">{variant}</p>
        </div>
      ))}
    </div>
  ),
};

export const AllColors: StoryObj = {
  name: "Image Placeholders / Colors",
  render: () => (
    <div className="flex flex-wrap gap-6 items-end">
      {(["teal", "cyan", "orange"] as const).map((color) => (
        <div key={color} className="flex flex-col items-center gap-2">
          <ImagePlaceholder variant="product" color={color} size={80} />
          <p className="text-xs text-[#495057] font-mono">{color}</p>
        </div>
      ))}
    </div>
  ),
};

export const Sizes: StoryObj = {
  name: "Image Placeholders / Sizes",
  render: () => (
    <div className="flex flex-wrap gap-6 items-end">
      {[40, 60, 80, 120, 160].map((size) => (
        <div key={size} className="flex flex-col items-center gap-2">
          <ImagePlaceholder variant="product" color="teal" size={size} />
          <p className="text-xs text-[#495057] font-mono">{size}px</p>
        </div>
      ))}
    </div>
  ),
};

export const Rounded: StoryObj = {
  name: "Rounded (User Avatar)",
  render: () => (
    <div className="flex flex-wrap gap-6 items-end">
      <ImagePlaceholder variant="user" color="cyan" size={80} rounded />
      <ImagePlaceholder variant="user" color="teal" size={80} rounded />
      <ImagePlaceholder variant="user" color="orange" size={80} rounded />
    </div>
  ),
};

export const EmptyStateDefault: StoryObj = {
  name: "Empty State / Default",
  render: () => (
    <div className="w-[400px] border border-[#dee2e6] rounded-lg">
      <EmptyState />
    </div>
  ),
};

export const EmptyStateWithAction: StoryObj = {
  name: "Empty State / With Action",
  render: () => (
    <div className="w-[400px] border border-[#dee2e6] rounded-lg">
      <EmptyState
        title="No products added"
        description="Add your first product to get started"
        action={<Button variant="primary" size="sm">Add Product</Button>}
      />
    </div>
  ),
};
