# Zwing Design System — Monorepo

> **One source of truth for all Zwing frontend products.**
> React + Vue components built from Figma, published as npm packages, consumed by every frontend app.

---

## Packages

| Package | Path | Description |
|---------|------|-------------|
| `@zwing/ui` | `packages/react-ui/` | React components — Tailwind + Radix UI, built from Figma |
| `@zwing/vue-ui` | `packages/vue-ui/` | Vue 3 components — Syncfusion Charts, Inputs, Rich Text Editor |

## Apps

| App | Path | Description |
|-----|------|-------------|
| `@zwing/react-gallery` | `apps/react-gallery/` | Next.js component gallery (dev preview, not published) |

---

## Quick Start

```bash
npm install          # Install all workspace dependencies

# Run React gallery (Next.js)
cd apps/react-gallery && npm run dev        # → http://localhost:3000

# Run React Storybook
cd packages/react-ui && npm run storybook   # → http://localhost:6006

# Run Vue Storybook (Syncfusion)
cd packages/vue-ui && npm run storybook     # → http://localhost:6007

# Build all libraries
npm run build        # runs via Turborepo
```

---

## Monorepo Structure

```
story-board/                    ← workspace root
├── packages/
│   ├── react-ui/               ← @zwing/ui  (React + Tailwind)
│   │   ├── src/
│   │   │   ├── components/ui/  ← 19 React components
│   │   │   ├── stories/        ← Storybook stories
│   │   │   ├── tokens/         ← Figma design tokens (auto-generated)
│   │   │   ├── styles/         ← globals.css (CSS variables)
│   │   │   └── index.ts        ← public API barrel export
│   │   ├── .storybook/         ← React Storybook config
│   │   ├── package.json
│   │   ├── tsup.config.ts      ← CJS + ESM library build
│   │   └── tailwind.preset.js  ← Tailwind preset for consumers
│   │
│   └── vue-ui/                 ← @zwing/vue-ui  (Vue 3 + Syncfusion)
│       ├── src/
│       │   ├── components/
│       │   │   ├── charts/     ← ZwingChart, ZwingSparkline
│       │   │   ├── inputs/     ← ZwingDatePicker, ZwingTimePicker,
│       │   │   │               ←   ZwingColorPicker, ZwingSlider, ZwingSignature
│       │   │   └── rte/        ← ZwingRTE (Rich Text Editor)
│       │   ├── stories/        ← Vue Storybook stories
│       │   ├── styles/         ← globals.css (Syncfusion + Tailwind + tokens)
│       │   └── index.ts        ← public API barrel export
│       ├── .storybook/         ← Vue Storybook config (@storybook/vue3-vite)
│       ├── package.json
│       └── vite.config.ts      ← Vite library mode build
│
├── apps/
│   └── react-gallery/          ← Next.js dev preview (@zwing/react-gallery)
│       ├── src/app/            ← Next.js App Router pages
│       ├── public/             ← Static assets
│       └── package.json
│
├── docs/                       ← All documentation
│   ├── README.md               ← Docs index
│   ├── DESIGN_SYSTEM.md        ← Architecture & Figma sync guide
│   ├── PUBLISHING.md           ← How to publish & share packages
│   ├── figma-mcp.md            ← Figma MCP setup (React)
│   └── syncfusion-mcp.md       ← Syncfusion MCP setup (Vue)
│
├── scripts/
│   └── export-figma-tokens.mjs ← Pulls tokens from Figma Variables API
│
├── .github/workflows/
│   ├── publish.yml             ← Publish @zwing/ui (React)
│   ├── publish-vue.yml         ← Publish @zwing/vue-ui (Vue)
│   ├── figma-sync.yml          ← Auto Figma token sync
│   └── consumer-update.yml     ← Update template for consuming repos
│
├── .mcp.json                   ← Syncfusion MCP server config (Claude Code)
├── package.json                ← Workspace root (npm workspaces)
├── turbo.json                  ← Turborepo task pipeline
└── tsconfig.base.json          ← Shared TypeScript base config
```

---

## React Package — `@zwing/ui`

Components built from Figma using the Figma Desktop MCP server.

| Category | Components |
|----------|-----------|
| **Primitives** | Button, Badge, Input |
| **Forms** | Selection (Radio/Checkbox), DataField, SearchBar, Upload, Toggle |
| **Feedback** | InfoSection, Placeholder, Progress, Tooltip |
| **Navigation** | Navigation (Topnav/Sidenav), Tabs |
| **Data** | Table |
| **Overlays** | Modal, Dropdown |
| **Cards** | AppCard (App/Data/Attachment) |

```ts
import { Button, Badge, Modal, Table } from "@zwing/ui";
```

---

## Vue Package — `@zwing/vue-ui`

Components built using Syncfusion Vue 3 (`@syncfusion/ej2-vue-*`).

| Category | Components |
|----------|-----------|
| **Charts** | ZwingChart (Line/Bar/Column/Area), ZwingSparkline |
| **Inputs** | ZwingDatePicker, ZwingTimePicker, ZwingColorPicker, ZwingSlider, ZwingSignature |
| **Rich Text** | ZwingRTE (full WYSIWYG editor) |

```ts
import { ZwingChart, ZwingDatePicker, ZwingRTE } from "@zwing/vue-ui";
import "@zwing/vue-ui/styles";  // Syncfusion CSS + Tailwind + Zwing tokens
```

> **Syncfusion License**: Register your license at app startup:
> ```ts
> import { registerLicense } from "@syncfusion/ej2-base";
> registerLicense("YOUR_SYNCFUSION_LICENSE_KEY");
> ```
> Free community license at https://www.syncfusion.com/products/communitylicense

---

## MCP Servers

This repo uses two MCP servers for AI-assisted development:

| Server | Purpose |
|--------|---------|
| **Figma Desktop MCP** | Build React components directly from Figma designs |
| **Syncfusion TypeScript MCP** | Build Vue components with accurate Syncfusion API context |

The Syncfusion MCP is pre-configured in `.mcp.json`. See [docs/syncfusion-mcp.md](./docs/syncfusion-mcp.md).

---

## Documentation

| Guide | Link |
|-------|------|
| Full architecture & workflow | [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md) |
| Publishing & sharing options | [docs/PUBLISHING.md](./docs/PUBLISHING.md) |
| Figma MCP + Claude Code (React) | [docs/figma-mcp.md](./docs/figma-mcp.md) |
| Syncfusion MCP + Claude Code (Vue) | [docs/syncfusion-mcp.md](./docs/syncfusion-mcp.md) |
| Docs index | [docs/README.md](./docs/README.md) |

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| **Turborepo** | Monorepo task orchestration & caching |
| **npm workspaces** | Package management across `packages/` and `apps/` |
| Next.js 15 | React component gallery |
| Storybook 8 | Component docs — React (:6006) + Vue (:6007) |
| Tailwind CSS v3 | Utility-first styling (React package) |
| tsup | React library bundler (CJS + ESM) |
| Vite | Vue library bundler (CJS + ESM) |
| Syncfusion EJ2 Vue | Chart, Input, and RTE components (Vue package) |
| Changesets | Semver versioning & changelog for both packages |
| GitHub Packages | Private npm registry |
| Figma MCP | Design-to-code for React |
| Syncfusion MCP | Component-accurate code generation for Vue |
