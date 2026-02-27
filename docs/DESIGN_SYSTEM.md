# @zwing/ui — Shared Design System

> **One source of truth.** Built from Figma → shipped as an npm package → consumed by every frontend product. When a design changes in Figma, a CI pipeline automatically propagates it to all apps.

---

## Table of Contents

1. [Architecture Overview](#1-architecture-overview)
2. [Repository Setup (this repo)](#2-repository-setup-this-repo)
3. [Figma → Code Sync](#3-figma--code-sync)
4. [Publishing to npm (GitHub Packages)](#4-publishing-to-npm-github-packages)
5. [Consuming the Package](#5-consuming-the-package)
6. [Propagating Changes to All Apps](#6-propagating-changes-to-all-apps)
7. [Developer Workflow (day-to-day)](#7-developer-workflow-day-to-day)
8. [Versioning & Changelog](#8-versioning--changelog)
9. [Secrets & Environment Variables](#9-secrets--environment-variables)
10. [Troubleshooting](#10-troubleshooting)

---

## 1. Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                          FIGMA                                      │
│   Zwing Console Design File  (design tokens + components)           │
└────────────────────────┬────────────────────────────────────────────┘
                         │  (A) Tokens Studio plugin  OR
                         │  (B) Figma Variables REST API
                         ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      zwing-ui (THIS REPO)                           │
│                                                                     │
│  src/tokens/          ← raw Figma tokens (JSON + CSS vars)          │
│  src/components/ui/   ← React components with Tailwind classes      │
│  src/stories/         ← Storybook stories                           │
│                                                                     │
│  GitHub Actions:                                                    │
│    figma-sync.yml  → pulls tokens, opens PR if changed             │
│    publish.yml     → builds @zwing/ui, publishes to GitHub Packages │
└────────────────────────┬────────────────────────────────────────────┘
                         │  npm publish @zwing/ui@X.Y.Z
                         │
              ┌──────────┼──────────┐
              ▼          ▼          ▼
         app-a       app-b       app-c       (consuming frontend repos)
              │
              └── consumer-update.yml receives repository_dispatch
                  event and opens a PR to bump @zwing/ui
```

### Key Principles

| Principle | Implementation |
|-----------|---------------|
| **Single source of truth** | All design decisions live in Figma and this repo |
| **Immutable releases** | Every change creates a new semver version |
| **Automated propagation** | GitHub Actions push updates to all consumers |
| **Opt-in per app** | Each app merges update PRs on its own schedule |
| **Zero runtime overhead** | Tailwind is purged at build time in each consumer |

---

## 2. Repository Setup (this repo)

### 2.1 Install dependencies

```bash
cd zwing-ui          # this repo
npm install          # includes tsup + @changesets/cli (already in package.json)
```

### 2.2 Build the library

```bash
npm run build:lib
# → dist/index.js   (CJS)
# → dist/index.mjs  (ESM)
# → dist/index.d.ts (TypeScript types)
```

### 2.3 Preview locally

```bash
npm run storybook    # Storybook on :6006
npm run dev          # Next.js gallery on :3000
```

### 2.4 Package structure

```
dist/
  index.js          ← CJS bundle (Node / older bundlers)
  index.mjs         ← ESM bundle (Vite, Next.js, etc.)
  index.d.ts        ← TypeScript declarations

src/
  components/ui/    ← component source (shipped in "files")
  tokens/
    figma.json      ← raw tokens from Figma
    css-variables.css ← :root { --zwing-... } CSS vars
  index.ts          ← barrel export

tailwind.preset.js  ← Tailwind preset for consuming apps
```

---

## 3. Figma → Code Sync

There are **two approaches** depending on your Figma plan:

### 3.1 Option A — Figma Variables API (Enterprise / Pro) ✅ Recommended

This approach is fully automated. The `figma-sync.yml` workflow runs every weekday morning and whenever Figma sends a webhook.

**One-time setup:**

1. **Get a Figma access token**
   - Go to Figma → Profile → Settings → Personal access tokens
   - Create a token with **File content** read scope
   - Add it as `FIGMA_ACCESS_TOKEN` in GitHub Secrets

2. **Get your file key**
   ```
   https://www.figma.com/design/Otakgi6LqCzOpEzKkZS8Xx/Zwing-Console
                                 ^^^^^^^^^^^^^^^^^^^^^^^^
                                 This is your FIGMA_FILE_KEY
   ```
   Add it as `FIGMA_FILE_KEY` in GitHub Secrets.

3. **(Optional) Figma Webhook for instant sync**

   When a designer saves changes in Figma, you want the CI to run immediately.
   Figma webhooks can POST to a GitHub Actions endpoint:

   ```bash
   # Figma Webhook → GitHub repository_dispatch
   # POST https://api.github.com/repos/YOUR_ORG/zwing-ui/dispatches
   # Body: { "event_type": "figma-updated" }

   # Set up with Figma's webhook API:
   curl -X POST https://api.figma.com/v2/webhooks \
     -H "X-Figma-Token: YOUR_FIGMA_TOKEN" \
     -H "Content-Type: application/json" \
     -d '{
       "event_type": "FILE_UPDATE",
       "team_id": "YOUR_FIGMA_TEAM_ID",
       "endpoint": "https://api.github.com/repos/YOUR_ORG/zwing-ui/dispatches",
       "passcode": "YOUR_SECRET",
       "description": "Trigger CI on Figma save"
     }'
   ```

   > **Note**: The Figma webhook payload needs to be adapted using a small serverless function (Vercel Edge / AWS Lambda) that translates the Figma payload to a `repository_dispatch` call with a GitHub PAT. See `scripts/figma-webhook-adapter.example.mjs`.

**What it does:**

```
Figma file saved
      ↓
figma-sync.yml triggers
      ↓
scripts/export-figma-tokens.mjs runs
      ↓
Compares src/tokens/figma.json with current
      ↓  (if changed)
Opens PR: "design: sync Figma tokens (#42)"
      ↓  (designer/dev reviews + merges)
publish.yml triggers
      ↓
New @zwing/ui version published
```

---

### 3.2 Option B — Tokens Studio Plugin (Free / Pro plans)

[Tokens Studio](https://tokens.studio/) is a free Figma plugin that exports design tokens to a GitHub-synced JSON file.

**Setup:**

1. Install **Tokens Studio** plugin in Figma
2. Connect it to this GitHub repo (Settings → GitHub → connect)
3. Set the token file path to `src/tokens/figma.json`
4. Designers click **Push to GitHub** after making changes
5. This creates a commit on a branch → triggers `figma-sync.yml` / `publish.yml`

**Figma Plugin Settings:**

| Setting | Value |
|---------|-------|
| Repository | `YOUR_ORG/zwing-ui` |
| Branch | `figma-tokens` |
| File path | `src/tokens/figma.json` |
| Token format | W3C Design Tokens |

> The `figma-tokens` branch is auto-PRed into `main` by the sync workflow.

---

### 3.3 Manual sync (no automation)

When you're using Claude Code with Figma Desktop MCP (as in this project), the sync is semi-automated:

```bash
# Developer runs:
npx claude-code "sync components from Figma and update the package"

# Claude Code:
# 1. Reads updated Figma nodes via MCP
# 2. Updates component files with new tokens
# 3. You review the diff and commit
```

---

## 4. Publishing to npm (GitHub Packages)

### 4.1 Setup GitHub Packages registry

All packages are scoped to `@zwing` and published to GitHub Packages.

**One-time org setup:**

1. Go to `github.com/YOUR_ORG` → Packages → Settings
2. Enable **Improved container support** (if not already)
3. The `GITHUB_TOKEN` in Actions has write access automatically

**Authenticate locally** (to install the package on your machine):

```bash
# ~/.npmrc  (global)
@zwing:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_PAT
```

### 4.2 Publish flow with Changesets

This repo uses [Changesets](https://github.com/changesets/changesets) for versioning.

**When you make a component change:**

```bash
# 1. Make your changes to src/components/ui/...

# 2. Create a changeset describing what changed
npx changeset

# Prompts you:
#   Which packages changed? → @zwing/ui
#   Bump type? → patch / minor / major
#   Summary? → "Button: add new 'ghost' variant"

# 3. Commit everything (including the .changeset/*.md file)
git add .
git commit -m "feat: add ghost button variant"
git push origin main
```

**What happens automatically:**

```
Push to main
    ↓
publish.yml runs
    ↓
Changesets detects pending changesets
    ↓ (if unpublished changesets exist)
Opens PR: "chore: release @zwing/ui v0.2.0"
    ↓ (you merge the Release PR)
publish.yml runs again
    ↓
npm publish → @zwing/ui@0.2.0
    ↓
repository_dispatch sent to all consumer repos
```

### 4.3 Versioning rules

| Change type | Version bump | When to use |
|-------------|-------------|-------------|
| `patch` | `0.1.0 → 0.1.1` | Bug fix, minor token tweak |
| `minor` | `0.1.0 → 0.2.0` | New component or variant added |
| `major` | `0.1.0 → 1.0.0` | Breaking API change (prop renamed, removed) |

---

## 5. Consuming the Package

### 5.1 Install in a consuming app

```bash
# Configure registry for @zwing scope (one-time, in .npmrc)
echo "@zwing:registry=https://npm.pkg.github.com" >> .npmrc
echo "//npm.pkg.github.com/:_authToken=\${GITHUB_TOKEN}" >> .npmrc

# Install
npm install @zwing/ui
```

### 5.2 Configure Tailwind (required)

The components use Tailwind utility classes. Add these to your app's `tailwind.config`:

```ts
// tailwind.config.ts  (in consuming app)
import zwingPreset from "@zwing/ui/tailwind-preset";

export default {
  presets: [zwingPreset],
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    // ↓ This tells Tailwind to scan @zwing/ui for class names
    "./node_modules/@zwing/ui/dist/**/*.js",
  ],
};
```

> **Why?** Tailwind purges unused CSS at build time. If it doesn't scan `@zwing/ui/dist`, classes used inside the package will be stripped.

### 5.3 Load IBM Plex Sans font

Components use `var(--font-ibm-plex-sans)`. Load it via `next/font`:

```tsx
// app/layout.tsx  (Next.js App Router)
import { IBM_Plex_Sans } from "next/font/google";

const ibmPlex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-sans",
});

export default function RootLayout({ children }) {
  return (
    <html className={ibmPlex.variable}>
      <body>{children}</body>
    </html>
  );
}
```

### 5.4 Import and use components

```tsx
import { Button, Badge, Modal, ModalFooter, Table, TableHeader,
         TableBody, TableRow, TableHead, TableCell } from "@zwing/ui";

export function ProductList() {
  return (
    <>
      <Button variant="primary" size="md">Add Product</Button>
      <Badge variant="label" color="green">Active</Badge>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>SKU</TableHead>
            <TableHead sortable>Name</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>P001</TableCell>
            <TableCell>Nike Air Max</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </>
  );
}
```

### 5.5 TypeScript support

All components ship `.d.ts` declaration files. TypeScript will auto-complete props,
variants, and events.

```tsx
import { Button, type ButtonProps } from "@zwing/ui";
//                ↑ types are included automatically
```

---

## 6. Propagating Changes to All Apps

### 6.1 Add the update workflow to each consumer

Copy `.github/workflows/consumer-update.yml` from this repo into each consuming
frontend repo's `.github/workflows/` directory.

This workflow listens for a `zwing-ui-published` event and opens a PR:

```
@zwing/ui published v0.3.0
         ↓
repository_dispatch → app-a, app-b, app-c
         ↓
Each app opens PR: "chore: update @zwing/ui to 0.3.0"
         ↓
App team reviews the visual diff and merges
```

### 6.2 Register consumer repos

In this (`zwing-ui`) repo, add a GitHub Actions variable:

```
Settings → Actions → Variables → New repository variable

Name:  CONSUMER_REPOS
Value: my-org/app-a,my-org/app-b,my-org/app-c
```

Add a secret with a PAT that has `repo` scope on all consumer repos:

```
Settings → Secrets → New repository secret

Name:  CONSUMER_REPOS_TOKEN
Value: ghp_...  (PAT with repo scope on all consumer repos)
```

### 6.3 Visual diffing (optional but recommended)

Add [Chromatic](https://www.chromatic.com/) to the consumer update PR to get a
visual diff of what changed:

```yaml
# In consumer-update.yml, after checkout:
- name: Install dependencies
  run: npm ci

- name: Run Chromatic
  uses: chromaui/action@v11
  with:
    projectToken: ${{ secrets.CHROMATIC_PROJECT_TOKEN }}
    exitOnceUploaded: true
```

---

## 7. Developer Workflow (day-to-day)

### 7.1 Designer changes a component in Figma

```
1. Designer tweaks color / spacing / variant in Figma
2. figma-sync.yml runs (scheduled or via webhook)
3. PR opened in zwing-ui: "design: sync Figma tokens"
4. Dev reviews the token diff (src/tokens/figma.json changes)
5. Dev updates components to use new tokens (if needed)
6. Dev creates a changeset: npx changeset
7. Merge → Release PR auto-opened → Merge → v0.x.x published
8. Consumer apps receive update PRs automatically
```

### 7.2 Developer adds a new component

```bash
# 1. Get design from Figma (using Claude Code + Figma MCP)
npx claude-code "build the new DatePicker component from Figma node 123:456"

# 2. Component is created in src/components/ui/date-picker.tsx
# 3. Export it from src/index.ts
# 4. Write a story in src/stories/DatePicker.stories.tsx
# 5. Create a changeset
npx changeset
# → Select @zwing/ui, minor bump, "add DatePicker component"

# 6. Commit and push
git add .
git commit -m "feat(date-picker): add new DatePicker component"
git push origin main
```

### 7.3 Developer fixes a bug in an existing component

```bash
# 1. Edit the component
vim src/components/ui/button.tsx

# 2. Create a patch changeset
npx changeset
# → patch bump, "fix focus ring not visible in dark mode"

# 3. Push
git commit -am "fix(button): restore focus ring visibility"
git push origin main
```

---

## 8. Versioning & Changelog

Changesets generates a `CHANGELOG.md` automatically on each release.

**Sample changelog entry:**

```md
## 0.4.0

### Minor Changes

- feat(navigation): add `SidenavBadge` sub-component (#38)

### Patch Changes

- fix(button): restore focus ring visibility in high-contrast mode (#40)
- design: update primary purple from #8540f5 → #7c3ef0 per Figma sync (#39)
```

Consumers can view the changelog at:
```
https://github.com/YOUR_ORG/zwing-ui/blob/main/CHANGELOG.md
```

---

## 9. Secrets & Environment Variables

### zwing-ui repo secrets

| Secret | Description |
|--------|-------------|
| `FIGMA_ACCESS_TOKEN` | Figma personal access token (for token export) |
| `FIGMA_FILE_KEY` | Figma file key (from URL) |
| `CONSUMER_REPOS_TOKEN` | GitHub PAT with `repo` scope on all consumer repos |

### zwing-ui repo variables (not secret)

| Variable | Example value |
|----------|--------------|
| `CONSUMER_REPOS` | `my-org/app-a,my-org/app-b,my-org/app-c` |

### Consumer repo secrets

| Secret | Description |
|--------|-------------|
| `CHROMATIC_PROJECT_TOKEN` | (Optional) For visual diffing |

> The `GITHUB_TOKEN` in Actions is automatic — no setup needed for installing from GitHub Packages within the same org.

---

## 10. Troubleshooting

### `npm install @zwing/ui` fails: 401 Unauthorized

```bash
# Make sure your .npmrc is correct:
@zwing:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=ghp_YOUR_PAT

# The PAT needs read:packages scope
```

### Tailwind classes not applied in consuming app

```ts
// Make sure your tailwind.config scans the package:
content: [
  "./src/**/*.{js,ts,jsx,tsx}",
  "./node_modules/@zwing/ui/dist/**/*.js",  // ← add this
]
```

### `"use client"` error in Next.js App Router

All Zwing components ship with `"use client"`. If you're wrapping them in a
Server Component, move the import to a Client Component file:

```tsx
// ✅ Correct — client component
"use client";
import { Button } from "@zwing/ui";

// ❌ Wrong — server component (will error)
import { Button } from "@zwing/ui";  // in a file without "use client"
```

### IBM Plex Sans font not loading

Make sure the CSS variable is available globally. In Next.js:

```tsx
// layout.tsx
<html className={ibmPlex.variable}>
```

### Figma sync PR not being opened

Check the `figma-sync.yml` Actions run logs. Common issues:
- `FIGMA_ACCESS_TOKEN` expired (Figma tokens expire after 1 year)
- The Figma file is on a free plan (Variables API requires Enterprise)
- Use **Option B (Tokens Studio)** for free plans

### Changeset not detected on push

Make sure you committed the `.changeset/*.md` file:

```bash
git status | grep .changeset
# Should show:  .changeset/silver-dogs-fly.md

git add .changeset/
git commit --amend --no-edit
```

---

## Quick Reference

```bash
# ── This repo (zwing-ui) ──────────────────────────────────────────────────────

npm run dev             # Next.js gallery  :3000
npm run storybook       # Storybook        :6006
npm run build:lib       # Build dist/
npx changeset           # Create a changeset (after making changes)
npm run release         # Build + publish (run by CI, not manually)

# ── Consuming app ─────────────────────────────────────────────────────────────

npm install @zwing/ui                  # Install
npm update @zwing/ui                   # Update to latest
npx changeset status                   # See pending releases
```

---

*Last updated: auto-generated. See [CHANGELOG.md](../CHANGELOG.md) for version history.*
