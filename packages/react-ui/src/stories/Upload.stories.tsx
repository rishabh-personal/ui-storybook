import type { Meta, StoryObj } from "@storybook/react";
import { FileUpload, UploadedFile, UploadList } from "@/components/ui/upload";

const meta: Meta = {
  title: "Zwing/Upload",
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Otakgi6LqCzOpEzKkZS8Xx/Zwing-Console?node-id=1212-26178",
    },
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-[480px]">
        <Story />
      </div>
    ),
  ],
};

export default meta;

// ── Stories ────────────────────────────────────────────────────────────────────

export const DropzoneEmpty: StoryObj = {
  name: "Dropzone / Empty",
  render: () => <FileUpload label="Attachments" />,
};

export const SingleFile: StoryObj = {
  name: "Uploaded File / Single",
  render: () => (
    <UploadedFile
      name="product-image-main.jpg"
      size="2.4 MB"
      onRemove={() => {}}
    />
  ),
};

export const FileList: StoryObj = {
  name: "Upload List / With Files",
  render: () => (
    <UploadList
      label="Attachments"
      files={[
        { name: "product-image-front.jpg", size: "1.2 MB" },
        { name: "product-image-back.jpg", size: "980 KB" },
        { name: "product-spec-sheet.pdf", size: "450 KB" },
      ]}
      onRemoveFile={() => {}}
    />
  ),
};

export const MultiColumn: StoryObj = {
  name: "Upload List / 2 Columns",
  render: () => (
    <div className="w-[640px]">
      <UploadList
        label="Images"
        columns={2}
        files={[
          { name: "front-view.jpg",  size: "1.2 MB" },
          { name: "back-view.jpg",   size: "980 KB" },
          { name: "side-view.jpg",   size: "1.1 MB" },
          { name: "detail-shot.jpg", size: "760 KB" },
        ]}
        onRemoveFile={() => {}}
      />
    </div>
  ),
};

export const LongFilename: StoryObj = {
  name: "Long Filename (truncated)",
  render: () => (
    <UploadedFile
      name="very-long-product-name-that-exceeds-the-available-space-in-the-row.jpeg"
      size="3.8 MB"
      onRemove={() => {}}
    />
  ),
};
