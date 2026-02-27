import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/ui/button";
import { Modal, ModalFooter } from "@/components/ui/modal";

const meta: Meta<typeof Modal> = {
  title: "Zwing/Modal",
  component: Modal,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Otakgi6LqCzOpEzKkZS8Xx/Zwing-Console?node-id=2025-137840",
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Modal>;

// ── Stories ────────────────────────────────────────────────────────────────

export const Default: Story = {
  render: () => (
    <Modal
      trigger={<Button variant="primary" size="md">Open Modal</Button>}
      title="Modal Title"
      description="Modal description goes here. It provides additional context about the action."
    >
      <ModalFooter>
        <Button variant="primary" size="md">Primary</Button>
        <Button variant="secondary" size="md">Secondary</Button>
        <Button variant="secondary" size="md">Secondary</Button>
      </ModalFooter>
    </Modal>
  ),
};

export const ConfirmDeactivate: Story = {
  render: () => (
    <Modal
      trigger={<Button variant="danger" size="md">Deactivate</Button>}
      title="Deactivate Entity"
      description={`Set EntityName as inactive?\nYou'll need to activate it to use it again.`}
    >
      <ModalFooter>
        <Button variant="danger" size="md">Yes, Deactivate</Button>
        <Button variant="tertiary" size="md">Do not Deactivate</Button>
      </ModalFooter>
    </Modal>
  ),
};

export const ConfirmDelete: Story = {
  render: () => (
    <Modal
      trigger={<Button variant="danger" size="md">Delete</Button>}
      title="Delete Entity"
      description={`Are you sure you want to delete EntityName?\nThis action cannot be undone.`}
    >
      <ModalFooter>
        <Button variant="danger" size="md">Yes, Delete</Button>
        <Button variant="tertiary" size="md">Do not Delete</Button>
      </ModalFooter>
    </Modal>
  ),
};

export const DiscardChanges: Story = {
  render: () => (
    <Modal
      trigger={<Button variant="secondary" size="md">Discard</Button>}
      title="Discard Changes?"
      description="Any data added or modified in this transaction will be lost."
    >
      <ModalFooter>
        <Button variant="primary-subdued" size="md">Yes, Discard</Button>
        <Button variant="tertiary" size="md">No, Cancel</Button>
      </ModalFooter>
    </Modal>
  ),
};
