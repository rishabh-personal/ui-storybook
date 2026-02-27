import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import {
  Topnav,
  Sidenav,
  SidenavItem,
  SidenavHeading,
} from "@/components/ui/navigation";

const meta: Meta = {
  title: "Zwing/Navigation",
  parameters: {
    layout: "padded",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Otakgi6LqCzOpEzKkZS8Xx/Zwing-Console?node-id=1407-132835",
    },
  },
  tags: ["autodocs"],
};

export default meta;

// ── Icons ──────────────────────────────────────────────────────────────────────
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
      <path d="M14 8c1.1 0 2 .9 2 2M16 16c0-2-1-3.5-3-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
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
function SettingsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <circle cx="9" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 2v2M9 14v2M2 9h2M14 9h2M3.6 3.6l1.4 1.4M13 13l1.4 1.4M3.6 14.4l1.4-1.4M13 5l1.4-1.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// ── Topnav ────────────────────────────────────────────────────────────────────

export const TopnavDefault: StoryObj = {
  name: "Topnav / Default",
  render: () => (
    <Topnav
      breadcrumbs={[
        { label: "Console", href: "#" },
        { label: "Products", href: "#" },
        { label: "Add Product" },
      ]}
      enterprise="Acme Corp"
      userInitial="A"
    />
  ),
};

export const TopnavSimple: StoryObj = {
  name: "Topnav / Single Breadcrumb",
  render: () => (
    <Topnav
      breadcrumbs={[{ label: "Dashboard" }]}
      enterprise="Zwing Demo"
      userInitial="Z"
    />
  ),
};

// ── Sidenav ───────────────────────────────────────────────────────────────────

export const SidenavExpanded: StoryObj = {
  name: "Sidenav / Expanded",
  render: () => (
    <div className="h-[500px] flex">
      <Sidenav
        header={
          <div className="flex items-center gap-2">
            <span className="size-8 rounded-full bg-[#0dcaf0] flex items-center justify-center text-white font-bold text-sm">Z</span>
            <span className="text-sm font-semibold text-[#212529]">Zwing POS</span>
          </div>
        }
      >
        <SidenavItem icon={<HomeIcon />} label="Dashboard" active />
        <SidenavHeading>Catalogue</SidenavHeading>
        <SidenavItem icon={<BoxIcon />} label="Products" count={12} />
        <SidenavItem icon={<BoxIcon />} label="Categories" />
        <SidenavHeading>People</SidenavHeading>
        <SidenavItem icon={<UsersIcon />} label="Customers" />
        <SidenavItem icon={<UsersIcon />} label="Staff" />
        <SidenavHeading>Reports</SidenavHeading>
        <SidenavItem icon={<ChartIcon />} label="Analytics" />
        <SidenavItem icon={<SettingsIcon />} label="Settings" />
      </Sidenav>
    </div>
  ),
};

export const SidenavCollapsed: StoryObj = {
  name: "Sidenav / Collapsed",
  render: () => (
    <div className="h-[500px] flex">
      <Sidenav collapsed>
        <SidenavItem icon={<HomeIcon />} label="Dashboard" active collapsed />
        <SidenavItem icon={<BoxIcon />} label="Products" collapsed />
        <SidenavItem icon={<UsersIcon />} label="Customers" collapsed />
        <SidenavItem icon={<ChartIcon />} label="Analytics" collapsed />
        <SidenavItem icon={<SettingsIcon />} label="Settings" collapsed />
      </Sidenav>
    </div>
  ),
};

function InteractiveSidenav() {
  const [collapsed, setCollapsed] = React.useState(false);
  const [active, setActive] = React.useState("dashboard");

  const items = [
    { id: "dashboard", label: "Dashboard", icon: <HomeIcon /> },
    { id: "products",  label: "Products",  icon: <BoxIcon />,  count: 12 },
    { id: "customers", label: "Customers", icon: <UsersIcon /> },
    { id: "analytics", label: "Analytics", icon: <ChartIcon /> },
    { id: "settings",  label: "Settings",  icon: <SettingsIcon /> },
  ];

  return (
    <div style={{ height: 500, display: "flex" }}>
      <Sidenav collapsed={collapsed} onCollapsedChange={setCollapsed}>
        <SidenavHeading collapsed={collapsed}>Main</SidenavHeading>
        {items.map((item) => (
          <SidenavItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            count={item.count}
            active={active === item.id}
            collapsed={collapsed}
            onClick={() => setActive(item.id)}
          />
        ))}
      </Sidenav>
      <div className="flex-1 p-8 bg-[#f8f9fa]">
        <p className="text-sm text-[#495057]">Active: <strong>{active}</strong></p>
      </div>
    </div>
  );
}

export const Interactive: StoryObj = {
  name: "Sidenav / Interactive (collapse toggle)",
  render: () => <InteractiveSidenav />,
};

export const SidenavItemStates: StoryObj = {
  name: "SidenavItem / All States",
  render: () => (
    <div className="w-[200px] bg-white border border-[#dee2e6] rounded-lg p-2 flex flex-col gap-0.5">
      <SidenavItem icon={<HomeIcon />} label="Default item" />
      <SidenavItem icon={<BoxIcon />} label="Active item" active />
      <SidenavItem icon={<UsersIcon />} label="With count" count={7} />
      <SidenavHeading>Section</SidenavHeading>
      <SidenavItem icon={<ChartIcon />} label="After heading" />
    </div>
  ),
};

export const FullLayout: StoryObj = {
  name: "Full App Layout",
  render: () => (
    <div className="flex flex-col" style={{ height: 500 }}>
      <Topnav
        breadcrumbs={[
          { label: "Console", href: "#" },
          { label: "Products", href: "#" },
        ]}
        enterprise="Acme Corp"
        userInitial="A"
      />
      <div className="flex flex-1 overflow-hidden">
        <Sidenav
          header={
            <span className="text-sm font-semibold text-[#212529]">Zwing POS</span>
          }
        >
          <SidenavItem icon={<HomeIcon />} label="Dashboard" />
          <SidenavItem icon={<BoxIcon />} label="Products" active count={8} />
          <SidenavItem icon={<UsersIcon />} label="Customers" />
        </Sidenav>
        <div className="flex-1 p-6 bg-[#f8f9fa]">
          <p className="text-sm text-[#6c757d]">Page content area</p>
        </div>
      </div>
    </div>
  ),
};
