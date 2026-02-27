import type { Meta, StoryObj } from "@storybook/vue3";
import ZwingChart from "../components/charts/ZwingChart.vue";
import ZwingSparkline from "../components/charts/ZwingSparkline.vue";

// ── Sample data ───────────────────────────────────────────────────────────

const monthlyRevenue = [
  { month: "Jan", revenue: 34000, target: 30000 },
  { month: "Feb", revenue: 28000, target: 30000 },
  { month: "Mar", revenue: 42000, target: 35000 },
  { month: "Apr", revenue: 38000, target: 35000 },
  { month: "May", revenue: 51000, target: 40000 },
  { month: "Jun", revenue: 47000, target: 40000 },
];

const categoryData = [
  { category: "Electronics", sales: 4200 },
  { category: "Apparel", sales: 3100 },
  { category: "Home", sales: 2800 },
  { category: "Beauty", sales: 1900 },
  { category: "Sports", sales: 2400 },
];

const trendData = [
  { x: 1, y: 10 },
  { x: 2, y: 18 },
  { x: 3, y: 14 },
  { x: 4, y: 22 },
  { x: 5, y: 19 },
  { x: 6, y: 27 },
];

// ── ZwingChart meta ───────────────────────────────────────────────────────

const meta: Meta<typeof ZwingChart> = {
  title: "Charts/ZwingChart",
  component: ZwingChart,
  tags: ["autodocs"],
  argTypes: {
    legendPosition: {
      control: "select",
      options: ["Top", "Bottom", "Left", "Right", "Auto"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof ZwingChart>;

export const ColumnChart: Story = {
  args: {
    title: "Monthly Revenue vs Target",
    height: "380px",
    showLegend: true,
    legendPosition: "Bottom",
    xAxis: { valueType: "Category", title: "Month" },
    yAxis: { title: "Revenue (₹)", labelFormat: "₹{value}" },
    series: [
      { dataSource: monthlyRevenue, xName: "month", yName: "revenue", name: "Revenue", type: "Column" },
      { dataSource: monthlyRevenue, xName: "month", yName: "target", name: "Target", type: "Line", width: 2 },
    ],
  },
};

export const LineChart: Story = {
  args: {
    title: "Revenue Trend",
    height: "350px",
    xAxis: { valueType: "Category", title: "Month" },
    yAxis: { title: "Revenue (₹)" },
    series: [
      { dataSource: monthlyRevenue, xName: "month", yName: "revenue", name: "Revenue", type: "Line" },
    ],
  },
};

export const BarChart: Story = {
  args: {
    title: "Sales by Category",
    height: "350px",
    xAxis: { valueType: "Category", title: "Category" },
    yAxis: { title: "Sales" },
    series: [
      { dataSource: categoryData, xName: "category", yName: "sales", name: "Sales", type: "Bar" },
    ],
  },
};

export const AreaChart: Story = {
  args: {
    title: "Revenue Area",
    height: "350px",
    xAxis: { valueType: "Category" },
    yAxis: { title: "Revenue" },
    series: [
      {
        dataSource: monthlyRevenue,
        xName: "month",
        yName: "revenue",
        name: "Revenue",
        type: "Area",
        fill: "rgba(133, 64, 245, 0.3)",
      },
    ],
  },
};

// ── ZwingSparkline stories ─────────────────────────────────────────────────

export const SparklineDefault: StoryObj<typeof ZwingSparkline> = {
  render: () => ({
    components: { ZwingSparkline },
    setup() {
      return { trendData };
    },
    template: `
      <div class="flex flex-col gap-4 p-4">
        <div class="flex items-center gap-6">
          <div>
            <p class="text-sm text-gray-500">Revenue</p>
            <p class="text-2xl font-semibold">₹51,200</p>
            <ZwingSparkline :dataSource="trendData" yName="y" type="Line" fill="#8540f5" />
          </div>
          <div>
            <p class="text-sm text-gray-500">Orders</p>
            <p class="text-2xl font-semibold">1,842</p>
            <ZwingSparkline :dataSource="trendData" yName="y" type="Column" fill="#0dcaf0" />
          </div>
          <div>
            <p class="text-sm text-gray-500">Returns</p>
            <p class="text-2xl font-semibold">127</p>
            <ZwingSparkline :dataSource="trendData" yName="y" type="Area" fill="#28a745" />
          </div>
        </div>
      </div>
    `,
  }),
};
