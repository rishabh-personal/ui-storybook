"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Toggle } from "@/components/ui/toggle";
import { Tabs, TabList, Tab } from "@/components/ui/tabs";
import { Tooltip } from "@/components/ui/tooltip";
import { Progress } from "@/components/ui/progress";
import { Modal, ModalFooter } from "@/components/ui/modal";
import {
  Dropdown,
  DropdownPanel,
  DropdownHeader,
  DropdownItem,
  DropdownDivider,
} from "@/components/ui/dropdown";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Radio, Checkbox, RadioGroup, CheckboxGroup } from "@/components/ui/selection";
import { InfoSection } from "@/components/ui/info-section";
import { SearchBar } from "@/components/ui/search-bar";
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
import { ImagePlaceholder, EmptyState } from "@/components/ui/placeholder";
import { FileUpload, UploadedFile, UploadList } from "@/components/ui/upload";
import { AppCard, DataCard, AttachmentCard } from "@/components/ui/app-card";
import {
  Topnav,
  Sidenav,
  SidenavItem,
  SidenavHeading,
} from "@/components/ui/navigation";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="text-xl font-semibold mb-4 pb-2 border-b border-border">{title}</h2>
      {children}
    </section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-3 mb-3">
      <span className="w-36 text-xs text-[var(--text-secondary)] font-mono shrink-0">{label}</span>
      {children}
    </div>
  );
}

// ── Nav icons ─────────────────────────────────────────────────────────────────
function HomeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path d="M3 7.5L9 2L15 7.5V16H11V11H7V16H3V7.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
function BoxIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path d="M16 6L9 2L2 6V12L9 16L16 12V6Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M2 6L9 10L16 6M9 10V16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function UsersIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <circle cx="7" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 16c0-3 2.2-5 5-5s5 2 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function ChartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path d="M2 14L6 9L10 11L14 5L16 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ── Product data for table demo ───────────────────────────────────────────────
const PRODUCTS = [
  { id: "P001", name: "Nike Air Max 97",   qty: 120, price: "₹8,999",  status: "Active" },
  { id: "P002", name: "Adidas Ultraboost", qty: 85,  price: "₹12,499", status: "Active" },
  { id: "P003", name: "Puma RS-X",         qty: 42,  price: "₹6,799",  status: "Inactive" },
];

export default function ComponentGallery() {
  return (
    <main className="min-h-screen p-12 bg-background">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-1">Component Gallery</h1>
        <p className="text-[var(--text-secondary)] mb-10">
          Visual overview of Zwing Console components. For interactive docs, open{" "}
          <a href="http://localhost:6006" target="_blank" className="underline">
            Storybook ↗
          </a>
        </p>

        {/* ── Button ─────────────────────────────────────────────────────────── */}
        <Section title="Button">
          {(["primary", "primary-subdued", "secondary", "tertiary", "danger", "accent"] as const).map(
            (variant) => (
              <Row key={variant} label={variant}>
                <Button variant={variant} size="sm">Button</Button>
                <Button variant={variant} size="md">Button</Button>
                <Button variant={variant} size="lg">Button</Button>
                <Button variant={variant} size="lg" disabled>Button</Button>
              </Row>
            )
          )}
        </Section>

        {/* ── Badge ──────────────────────────────────────────────────────────── */}
        <Section title="Badge">
          <Row label="label">
            {(["grey","teal","cyan","blue","green","indigo","purple","pink","orange","red","yellow"] as const).map((c) => (
              <Badge key={c} variant="label" color={c} size="md">{c}</Badge>
            ))}
          </Row>
          <Row label="label-alt">
            {(["grey","teal","cyan","blue","green","indigo","purple","pink","orange","red","yellow"] as const).map((c) => (
              <Badge key={c} variant="label-alt" color={c} size="md">{c}</Badge>
            ))}
          </Row>
          <Row label="chips">
            <Badge variant="filter" color="teal" size="md">Filter</Badge>
            <Badge variant="filter" color="cyan" size="md" onRemove={() => {}}>Filter ×</Badge>
            <Badge variant="selection" size="md">Selection</Badge>
            <Badge variant="selection-active" size="md">Active</Badge>
          </Row>
        </Section>

        {/* ── Toggle ─────────────────────────────────────────────────────────── */}
        <Section title="Toggle">
          {(["lg", "md", "sm"] as const).map((size) => (
            <Row key={size} label={size}>
              <Toggle size={size} defaultChecked={false} />
              <Toggle size={size} defaultChecked={true} />
              <Toggle size={size} defaultChecked={false} disabled />
              <Toggle size={size} defaultChecked={true} disabled />
              <Toggle size={size} defaultChecked={false} showLabel={false} />
              <Toggle size={size} defaultChecked={true} showLabel={false} />
            </Row>
          ))}
        </Section>

        {/* ── Selection ──────────────────────────────────────────────────────── */}
        <Section title="Selection (Radio + Checkbox)">
          <div className="flex flex-wrap gap-12">
            <div>
              <p className="text-xs font-semibold text-[#495057] uppercase tracking-wide mb-3">Radio</p>
              <div className="flex flex-col gap-3">
                <Radio label="Default" />
                <Radio label="Selected" defaultChecked />
                <Radio label="Disabled" disabled />
                <Radio label="Disabled + Checked" disabled defaultChecked />
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#495057] uppercase tracking-wide mb-3">Checkbox</p>
              <div className="flex flex-col gap-3">
                <Checkbox label="Unchecked" />
                <Checkbox label="Checked" defaultChecked />
                <Checkbox label="Indeterminate" checked="indeterminate" />
                <Checkbox label="Disabled" disabled />
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#495057] uppercase tracking-wide mb-3">RadioGroup</p>
              <RadioGroup
                defaultValue="option2"
                name="gallery-demo"
                options={[
                  { value: "option1", label: "Option 1" },
                  { value: "option2", label: "Option 2" },
                  { value: "option3", label: "Option 3" },
                ]}
              />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#495057] uppercase tracking-wide mb-3">CheckboxGroup</p>
              <CheckboxGroup
                defaultValue={["read"]}
                options={[
                  { value: "read",   label: "Read" },
                  { value: "write",  label: "Write" },
                  { value: "delete", label: "Delete" },
                ]}
              />
            </div>
          </div>
        </Section>

        {/* ── Tabs ───────────────────────────────────────────────────────────── */}
        <Section title="Tabs">
          <Row label="md">
            <Tabs defaultTab="t1" size="md">
              <TabList>
                <Tab id="t1" label="Tab Name" count={12} showCount />
                <Tab id="t2" label="Tab Name" count={12} showCount />
                <Tab id="t3" label="Tab Name" count={12} showCount />
                <Tab id="t4" label="Tab Name" count={12} showCount />
              </TabList>
            </Tabs>
          </Row>
          <Row label="lg">
            <Tabs defaultTab="t1" size="lg">
              <TabList>
                <Tab id="t1" label="Tab Name" count={12} showCount />
                <Tab id="t2" label="Tab Name" count={12} showCount />
                <Tab id="t3" label="Tab Name" count={12} showCount />
                <Tab id="t4" label="Tab Name" count={12} showCount />
              </TabList>
            </Tabs>
          </Row>
        </Section>

        {/* ── InfoSection ────────────────────────────────────────────────────── */}
        <Section title="Info Section">
          <div className="flex flex-col gap-3 max-w-lg">
            <InfoSection
              variant="info"
              label="Info"
              description="Informational message with additional context shown here."
              linkText="Learn more"
              showLink
            />
            <InfoSection
              variant="success"
              label="Success"
              description="The operation completed successfully."
              linkText="View details"
              showLink
            />
            <InfoSection
              variant="danger"
              label="Warning"
              description="This action cannot be undone. Please review before continuing."
              linkText="See impact"
              showLink
            />
          </div>
        </Section>

        {/* ── Search Bar ─────────────────────────────────────────────────────── */}
        <Section title="Search Bar">
          <div className="flex flex-col gap-4 max-w-xl">
            <SearchBar mode="search" showAutoSwitch />
            <SearchBar mode="scan" showAutoSwitch />
            <SearchBar mode="search" defaultValue="Nike Air Max" showAutoSwitch />
          </div>
        </Section>

        {/* ── Table ──────────────────────────────────────────────────────────── */}
        <Section title="Table">
          <div className="border border-[#dee2e6] rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>SKU</TableHead>
                  <TableHead sortable sortDirection="asc">Product Name</TableHead>
                  <TableHead sortable sortDirection={null}>Qty</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {PRODUCTS.map((p, i) => (
                  <TableRow key={p.id} selected={i === 1}>
                    <TableCell><TableLink href="#">{p.id}</TableLink></TableCell>
                    <TableCell>{p.name}</TableCell>
                    <TableCell>{p.qty}</TableCell>
                    <TableCell>{p.price}</TableCell>
                    <TableCell>{p.status}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <Pagination page={1} totalPages={5} totalItems={48} pageSize={10} onPageChange={() => {}} />
          </div>
          <div className="border border-[#dee2e6] rounded-lg overflow-hidden mt-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Qty</TableHead>
                  <TableHead>Price</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell colSpan={3} className="p-0">
                    <TableEmptyState title="No products found" description="Try adjusting your search" />
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </Section>

        {/* ── Placeholder ────────────────────────────────────────────────────── */}
        <Section title="Image Placeholder">
          <Row label="variants">
            {(["product", "file", "user", "apparel"] as const).map((v) => (
              <div key={v} className="flex flex-col items-center gap-1">
                <ImagePlaceholder variant={v} color="teal" size={64} />
                <span className="text-[10px] text-[#6c757d] font-mono">{v}</span>
              </div>
            ))}
          </Row>
          <Row label="colors">
            {(["teal", "cyan", "orange"] as const).map((c) => (
              <div key={c} className="flex flex-col items-center gap-1">
                <ImagePlaceholder variant="product" color={c} size={64} />
                <span className="text-[10px] text-[#6c757d] font-mono">{c}</span>
              </div>
            ))}
          </Row>
          <Row label="rounded">
            <ImagePlaceholder variant="user" color="cyan"   size={64} rounded />
            <ImagePlaceholder variant="user" color="teal"   size={64} rounded />
            <ImagePlaceholder variant="user" color="orange" size={64} rounded />
          </Row>
          <Row label="empty state">
            <div className="border border-[#dee2e6] rounded-lg w-80">
              <EmptyState
                title="No products added"
                description="Add your first product to get started"
                action={<Button variant="primary" size="sm">Add Product</Button>}
              />
            </div>
          </Row>
        </Section>

        {/* ── Upload ─────────────────────────────────────────────────────────── */}
        <Section title="Upload">
          <div className="flex flex-col gap-6 max-w-md">
            <FileUpload label="Attachments" />
            <UploadedFile name="product-image.jpg" size="1.2 MB" onRemove={() => {}} />
            <UploadList
              label="Product Images"
              files={[
                { name: "front-view.jpg",  size: "1.2 MB" },
                { name: "back-view.jpg",   size: "980 KB" },
                { name: "detail-shot.jpg", size: "760 KB" },
              ]}
              onRemoveFile={() => {}}
            />
          </div>
        </Section>

        {/* ── Cards ──────────────────────────────────────────────────────────── */}
        <Section title="Cards">
          <p className="text-xs font-semibold text-[#495057] uppercase tracking-wide mb-3">AppCard</p>
          <div className="grid grid-cols-2 gap-4 max-w-2xl mb-6">
            <AppCard
              name="Loyalty Program"
              description="Reward customers with points and exclusive offers."
              iconBg="bg-[#0dcaf0]"
            />
            <AppCard
              name="POS Integration"
              description="Connect your point-of-sale system for real-time inventory."
              iconBg="bg-[#8540f5]"
              badge={<Badge variant="label" color="green" size="sm">Active</Badge>}
            />
          </div>

          <p className="text-xs font-semibold text-[#495057] uppercase tracking-wide mb-3">DataCard</p>
          <div className="flex flex-wrap gap-4 mb-6">
            <DataCard label="Total Revenue" value="₹2,45,780" trend={8.3}  transactions={512} />
            <DataCard label="Orders"         value="1,204"      trend={3.1}  transactions={1204} />
            <DataCard label="Returns"        value="₹14,200"    trend={-2.8} transactions={31} />
          </div>

          <p className="text-xs font-semibold text-[#495057] uppercase tracking-wide mb-3">AttachmentCard</p>
          <div className="grid grid-cols-4 gap-3 max-w-sm">
            <AttachmentCard name="front.jpg"  size="1.2 MB" />
            <AttachmentCard name="back.jpg"   size="980 KB" />
            <AttachmentCard name="detail.png" size="760 KB" />
            <AttachmentCard name="spec.pdf"   size="450 KB" />
          </div>
        </Section>

        {/* ── Navigation ─────────────────────────────────────────────────────── */}
        <Section title="Navigation">
          <p className="text-xs font-semibold text-[#495057] uppercase tracking-wide mb-3">Topnav</p>
          <div className="border border-[#dee2e6] rounded-lg overflow-hidden mb-6">
            <Topnav
              breadcrumbs={[
                { label: "Console", href: "#" },
                { label: "Products", href: "#" },
                { label: "Add Product" },
              ]}
              enterprise="Acme Corp"
              userInitial="A"
            />
          </div>

          <p className="text-xs font-semibold text-[#495057] uppercase tracking-wide mb-3">Sidenav</p>
          <div className="flex gap-4">
            {/* Expanded */}
            <div className="border border-[#dee2e6] rounded-lg overflow-hidden" style={{ height: 360 }}>
              <Sidenav
                header={
                  <div className="flex items-center gap-2">
                    <span className="size-7 rounded-full bg-[#0dcaf0] flex items-center justify-center text-white font-bold text-xs">Z</span>
                    <span className="text-sm font-semibold text-[#212529]">Zwing POS</span>
                  </div>
                }
              >
                <SidenavItem icon={<HomeIcon />} label="Dashboard" active />
                <SidenavHeading>Catalogue</SidenavHeading>
                <SidenavItem icon={<BoxIcon />} label="Products" count={12} />
                <SidenavItem icon={<UsersIcon />} label="Customers" />
                <SidenavItem icon={<ChartIcon />} label="Analytics" />
              </Sidenav>
            </div>

            {/* Collapsed */}
            <div className="border border-[#dee2e6] rounded-lg overflow-hidden" style={{ height: 360 }}>
              <Sidenav collapsed>
                <SidenavItem icon={<HomeIcon />} label="Dashboard" active collapsed />
                <SidenavItem icon={<BoxIcon />} label="Products"   collapsed />
                <SidenavItem icon={<UsersIcon />} label="Customers" collapsed />
                <SidenavItem icon={<ChartIcon />} label="Analytics" collapsed />
              </Sidenav>
            </div>
          </div>
        </Section>

        {/* ── Modal ──────────────────────────────────────────────────────────── */}
        <Section title="Modal">
          <Row label="default">
            <Modal
              trigger={<Button variant="primary" size="md">Open Modal</Button>}
              title="Modal Title"
              description="Modal description goes here. It provides additional context about the action."
            >
              <ModalFooter>
                <Button variant="primary" size="md">Primary</Button>
                <Button variant="secondary" size="md">Secondary</Button>
              </ModalFooter>
            </Modal>
            <Modal
              trigger={<Button variant="danger" size="md">Delete…</Button>}
              title="Delete Entity"
              description={`Are you sure you want to delete EntityName?\nThis action cannot be undone.`}
            >
              <ModalFooter>
                <Button variant="danger" size="md">Yes, Delete</Button>
                <Button variant="tertiary" size="md">Do not Delete</Button>
              </ModalFooter>
            </Modal>
          </Row>
        </Section>

        {/* ── Dropdown ───────────────────────────────────────────────────────── */}
        <Section title="Dropdown">
          <Row label="panel">
            <DropdownPanel className="w-[200px]">
              <DropdownHeader>Option</DropdownHeader>
              <DropdownItem>Option</DropdownItem>
              <DropdownItem>Option</DropdownItem>
              <DropdownItem selected>Selected</DropdownItem>
              <DropdownItem count={12} showCount>With count</DropdownItem>
              <DropdownDivider />
              <DropdownItem hasSubmenu>Submenu</DropdownItem>
            </DropdownPanel>
          </Row>
          <Row label="trigger">
            <Dropdown trigger={<Button variant="secondary" size="md">Actions ▾</Button>}>
              <DropdownHeader>Actions</DropdownHeader>
              <DropdownItem>Edit</DropdownItem>
              <DropdownItem>Duplicate</DropdownItem>
              <DropdownDivider />
              <DropdownItem>Delete</DropdownItem>
            </Dropdown>
          </Row>
        </Section>

        {/* ── Progress ───────────────────────────────────────────────────────── */}
        <Section title="Progress">
          <div className="flex flex-col gap-6 max-w-xs">
            <Progress value={5}   label="Checking products to import"    description="Any information of note can be displayed here" />
            <Progress value={50}  label="Adding products to transaction" description="Any information of note can be displayed here" />
            <Progress value={100} label="Finalising import"              description="Any information of note can be displayed here" />
          </div>
        </Section>

        {/* ── Tooltip ────────────────────────────────────────────────────────── */}
        <Section title="Tooltip">
          <Row label="sides">
            {(["top", "bottom", "left", "right"] as const).map((side) => (
              <Tooltip key={side} content={`Tooltip on ${side}`} side={side}>
                <Button variant="secondary" size="sm">{side}</Button>
              </Tooltip>
            ))}
          </Row>
        </Section>

        {/* ── Input ──────────────────────────────────────────────────────────── */}
        <Section title="Input">
          <div className="flex flex-col gap-3 max-w-sm">
            <Input placeholder="Default input" />
            <Input type="email" placeholder="Email address" />
            <Input type="password" placeholder="Password" />
            <Input placeholder="Disabled" disabled />
          </div>
        </Section>

        {/* ── Card ───────────────────────────────────────────────────────────── */}
        <Section title="Card (shadcn)">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Card Title</CardTitle>
                <CardDescription>Card description goes here.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[var(--text-secondary)]">Card body content.</p>
              </CardContent>
              <CardFooter className="gap-2">
                <Button variant="primary" size="md">Save</Button>
                <Button variant="secondary" size="md">Cancel</Button>
              </CardFooter>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Feature</CardTitle>
                  <Badge>New</Badge>
                </div>
                <CardDescription>Card with badge.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[var(--text-secondary)]">Content here.</p>
              </CardContent>
            </Card>
          </div>
        </Section>
      </div>
    </main>
  );
}
