import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";
import ZwingDatePicker from "../components/inputs/ZwingDatePicker.vue";
import ZwingTimePicker from "../components/inputs/ZwingTimePicker.vue";
import ZwingColorPicker from "../components/inputs/ZwingColorPicker.vue";
import ZwingSlider from "../components/inputs/ZwingSlider.vue";
import ZwingSignature from "../components/inputs/ZwingSignature.vue";

// ── DatePicker ─────────────────────────────────────────────────────────────

const dateMeta: Meta<typeof ZwingDatePicker> = {
  title: "Inputs/ZwingDatePicker",
  component: ZwingDatePicker,
  tags: ["autodocs"],
};
export default dateMeta;
type DateStory = StoryObj<typeof ZwingDatePicker>;

export const DatePickerDefault: DateStory = {
  args: {
    label: "Delivery Date",
    placeholder: "Select date",
    format: "dd/MM/yyyy",
    required: true,
  },
};

export const DatePickerWithError: DateStory = {
  args: {
    label: "Delivery Date",
    placeholder: "Select date",
    error: "Please select a valid delivery date",
    required: true,
  },
};

export const DatePickerDisabled: DateStory = {
  args: {
    label: "Delivery Date",
    modelValue: new Date(),
    disabled: true,
  },
};

// ── All Inputs Showcase ─────────────────────────────────────────────────────

export const AllInputs: StoryObj = {
  render: () => ({
    components: {
      ZwingDatePicker,
      ZwingTimePicker,
      ZwingColorPicker,
      ZwingSlider,
      ZwingSignature,
    },
    setup() {
      const date = ref<Date | null>(null);
      const time = ref<string | null>(null);
      const color = ref("#8540f5");
      const slider = ref(40);
      return { date, time, color, slider };
    },
    template: `
      <div class="grid grid-cols-2 gap-6 p-6" style="max-width: 800px;">
        <ZwingDatePicker
          v-model="date"
          label="Delivery Date"
          placeholder="Select date"
          required
        />
        <ZwingTimePicker
          v-model="time"
          label="Pickup Time"
          placeholder="Select time"
          :step="30"
        />
        <ZwingColorPicker
          v-model="color"
          label="Brand Color"
          mode="Palette"
        />
        <ZwingSlider
          v-model="slider"
          label="Discount %"
          :min="0"
          :max="100"
          :step="5"
          showTicks
          :ticksFrequency="20"
        />
        <div class="col-span-2">
          <ZwingSignature
            label="Customer Signature"
            height="160px"
          />
        </div>
      </div>
    `,
  }),
};
