import type { Meta, StoryObj } from "@storybook/react";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableLink,
  Pagination,
  TableEmptyState,
} from "@/components/ui/table";

const meta: Meta = {
  title: "Zwing/Table",
  parameters: {
    layout: "padded",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Otakgi6LqCzOpEzKkZS8Xx/Zwing-Console?node-id=414-10636",
    },
  },
  tags: ["autodocs"],
};

export default meta;

// ── Sample data ────────────────────────────────────────────────────────────────
const PRODUCTS = [
  { id: "P001", name: "Nike Air Max 97", category: "Footwear", qty: 120, price: "₹8,999", status: "Active" },
  { id: "P002", name: "Adidas Ultraboost", category: "Footwear", qty: 85, price: "₹12,499", status: "Active" },
  { id: "P003", name: "Puma RS-X", category: "Footwear", qty: 42, price: "₹6,799", status: "Inactive" },
  { id: "P004", name: "Reebok Classic", category: "Footwear", qty: 0, price: "₹4,999", status: "Out of stock" },
  { id: "P005", name: "New Balance 990", category: "Footwear", qty: 67, price: "₹14,999", status: "Active" },
];

// ── Stories ────────────────────────────────────────────────────────────────────

export const Default: StoryObj = {
  render: () => (
    <div className="border border-[#dee2e6] rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>SKU</TableHead>
            <TableHead sortable sortDirection="asc">Product Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead sortable sortDirection={null}>Qty</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {PRODUCTS.map((p) => (
            <TableRow key={p.id}>
              <TableCell><TableLink href="#">{p.id}</TableLink></TableCell>
              <TableCell>{p.name}</TableCell>
              <TableCell>{p.category}</TableCell>
              <TableCell>{p.qty}</TableCell>
              <TableCell>{p.price}</TableCell>
              <TableCell>{p.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Pagination page={1} totalPages={5} totalItems={48} pageSize={10} onPageChange={() => {}} />
    </div>
  ),
};

export const WithSelectedRow: StoryObj = {
  name: "With Selected Row",
  render: () => (
    <div className="border border-[#dee2e6] rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>SKU</TableHead>
            <TableHead>Product Name</TableHead>
            <TableHead>Qty</TableHead>
            <TableHead>Price</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {PRODUCTS.slice(0, 3).map((p, i) => (
            <TableRow key={p.id} selected={i === 1}>
              <TableCell><TableLink href="#">{p.id}</TableLink></TableCell>
              <TableCell>{p.name}</TableCell>
              <TableCell>{p.qty}</TableCell>
              <TableCell>{p.price}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  ),
};

export const EmptyState: StoryObj = {
  name: "Empty State",
  render: () => (
    <div className="border border-[#dee2e6] rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>SKU</TableHead>
            <TableHead>Product Name</TableHead>
            <TableHead>Qty</TableHead>
            <TableHead>Price</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell colSpan={4} className="p-0">
              <TableEmptyState
                title="No products found"
                description="Try adjusting your search or filters"
              />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  ),
};

export const PaginationStory: StoryObj = {
  name: "Pagination",
  render: () => (
    <div className="border border-[#dee2e6] rounded-lg overflow-hidden">
      <Pagination page={3} totalPages={8} totalItems={78} pageSize={10} onPageChange={() => {}} />
    </div>
  ),
};

export const Sortable: StoryObj = {
  name: "Sortable Columns",
  render: () => (
    <div className="border border-[#dee2e6] rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead sortable sortDirection="asc">Name ↑</TableHead>
            <TableHead sortable sortDirection="desc">Price ↓</TableHead>
            <TableHead sortable sortDirection={null}>Qty (none)</TableHead>
            <TableHead>Status (unsortable)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {PRODUCTS.slice(0, 3).map((p) => (
            <TableRow key={p.id}>
              <TableCell>{p.name}</TableCell>
              <TableCell>{p.price}</TableCell>
              <TableCell>{p.qty}</TableCell>
              <TableCell>{p.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  ),
};
