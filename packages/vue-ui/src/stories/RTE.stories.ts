import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";
import ZwingRTE from "../components/rte/ZwingRTE.vue";

const meta: Meta<typeof ZwingRTE> = {
  title: "Rich Text Editor/ZwingRTE",
  component: ZwingRTE,
  tags: ["autodocs"],
  argTypes: {
    height: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof ZwingRTE>;

export const Default: Story = {
  args: {
    label: "Product Description",
    placeholder: "Describe your product...",
    height: "350px",
  },
};

export const WithContent: Story = {
  args: {
    label: "Order Notes",
    height: "300px",
    modelValue:
      "<p>This order requires <strong>priority handling</strong>.</p><ul><li>Fragile items inside</li><li>Deliver before 5 PM</li></ul>",
  },
};

export const Compact: Story = {
  args: {
    label: "Quick Note",
    height: "200px",
    toolbarSettings: {
      type: "Scrollable",
      items: ["Bold", "Italic", "Underline", "|", "OrderedList", "UnorderedList", "|", "CreateLink"],
    },
  },
};

export const WithValidation: Story = {
  args: {
    label: "Return Reason",
    height: "250px",
    placeholder: "Explain the return reason...",
    error: "Please provide a detailed return reason (minimum 50 characters)",
    showCount: true,
    maxLength: 500,
  },
};

export const ReadOnly: Story = {
  args: {
    label: "Terms & Conditions",
    height: "300px",
    readonly: true,
    modelValue:
      "<h3>Terms of Service</h3><p>By using this service, you agree to our <strong>Terms & Conditions</strong>.</p><ol><li>All sales are final</li><li>Refunds within 30 days</li><li>Standard shipping applies</li></ol>",
  },
};

export const Interactive: StoryObj = {
  render: () => ({
    components: { ZwingRTE },
    setup() {
      const content = ref("");
      const charCount = ref(0);
      function handleChange(val: string) {
        content.value = val;
        // Strip HTML tags to count real characters
        const text = val.replace(/<[^>]*>/g, "");
        charCount.value = text.length;
      }
      return { content, charCount, handleChange };
    },
    template: `
      <div class="flex flex-col gap-4" style="max-width: 800px;">
        <ZwingRTE
          label="Announcement"
          placeholder="Write your announcement..."
          height="300px"
          :modelValue="content"
          @change="handleChange"
          showCount
          :maxLength="1000"
        />
        <p class="text-sm text-gray-500">
          Characters typed: <strong>{{ charCount }}</strong>
        </p>
      </div>
    `,
  }),
};
