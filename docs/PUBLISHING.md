# Publishing @zwing/ui — Distribution Options

> How to share this component library across all your frontend repos.

---

## Your 3 Options

### Option 1 — Git Dependency (no publishing, easiest to start)

No registry, no publishing step. Other repos install directly from GitHub.

```bash
npm install github:YOUR_ORG/zwing-ui
```

Or pin to a specific tag:

```bash
npm install github:YOUR_ORG/zwing-ui#v0.2.0
```

**In the consuming app's `package.json`:**

```json
{
  "dependencies": {
    "@zwing/ui": "github:YOUR_ORG/zwing-ui#main"
  }
}
```

| | |
|---|---|
| ✅ **Pros** | Zero setup, works today, private by default (only people with repo access can install) |
| ❌ **Cons** | No semantic versioning, `npm update` pulls from git HEAD (can be unstable), slower installs (git clone vs tarball) |
| 🎯 **Best for** | Internal teams, early stages, ≤ 3 consuming apps |

---

### Option 2 — GitHub Packages (private npm registry, free with GitHub) ✅ Recommended

Publish to GitHub's built-in npm registry. Free for private packages within your org. No external service needed.

**Publish (this repo):**

```bash
# One-time — add to .npmrc in this repo
echo "@zwing:registry=https://npm.pkg.github.com" >> .npmrc

# Publish
npm publish
```

**Install in consuming apps:**

```bash
# Each developer and CI machine needs this in their ~/.npmrc (or project .npmrc)
@zwing:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=ghp_YOUR_PERSONAL_ACCESS_TOKEN
```

Then install normally:

```bash
npm install @zwing/ui
```

| | |
|---|---|
| ✅ **Pros** | Proper semver, fast installs, integrated with GitHub, free for private packages |
| ❌ **Cons** | Every developer + every CI machine needs a GitHub PAT in `.npmrc` |
| 🎯 **Best for** | Teams already on GitHub, want proper versioning, ≤ 10 consuming apps |

---

### Option 3 — Public npmjs.com (fully public)

Publish to the public npm registry. Anyone can `npm install @zwing/ui` — no token setup needed anywhere.

```bash
npm publish --access public
```

**In consuming apps:**

```bash
npm install @zwing/ui   # just works, no .npmrc configuration needed
```

| | |
|---|---|
| ✅ **Pros** | Zero friction for consumers, standard npm workflow, no auth setup |
| ❌ **Cons** | Package is **publicly visible** — only use if your component code is not sensitive |
| 🎯 **Best for** | Open source design systems |

---

## Recommended Path

Since this is an internal Zwing product:

```
Start with Option 1 (Git dep)  →  migrate to Option 2 (GitHub Packages) when stable
```

---

## Option 1 — Quick Start (5 minutes)

The repo is already configured. Do this:

### Step 1 — Build the dist (in this repo)

```bash
npm install          # installs tsup (already in devDependencies)
npm run build:lib    # creates dist/index.js, dist/index.mjs, dist/index.d.ts
git add dist/
git commit -m "chore: ship built dist"
git push
```

### Step 2 — Install in each consuming app

```bash
npm install github:YOUR_ORG/zwing-ui
```

### Step 3 — Add Tailwind content path

In the consuming app's `tailwind.config.ts`:

```ts
export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@zwing/ui/dist/**/*.js",  // ← add this line
  ],
};
```

### Step 4 — Load IBM Plex Sans font

In `app/layout.tsx` (Next.js App Router):

```tsx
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

### Step 5 — Import and use

```tsx
import { Button, Badge, Modal, ModalFooter } from "@zwing/ui";

export function MyPage() {
  return (
    <>
      <Button variant="primary" size="md">Save</Button>
      <Badge variant="label" color="green">Active</Badge>
    </>
  );
}
```

That's it — no registry, no tokens, no `.npmrc` setup.

---

## Option 2 — GitHub Packages Setup

When you're ready for proper versioning, follow these steps.

### 1. Create a GitHub Personal Access Token

Go to **GitHub → Settings → Developer Settings → Personal Access Tokens → Fine-grained tokens**

Required permissions:
- `read:packages` — for installing
- `write:packages` — for publishing (only needed in this repo's CI)

### 2. Configure `.npmrc` in this repo

```
# .npmrc (already exists in this repo)
@zwing:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

The `${NODE_AUTH_TOKEN}` is set automatically by the GitHub Actions workflow.

### 3. Publish manually (first time)

```bash
export NODE_AUTH_TOKEN=ghp_YOUR_TOKEN
npm run build:lib
npm publish
```

After this, the `publish.yml` CI workflow handles all future publishes automatically via Changesets.

### 4. Set up consuming apps

Each consuming app needs this in its `.npmrc`:

```
@zwing:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

In CI (GitHub Actions), `GITHUB_TOKEN` is available automatically. For local development, developers use their personal PAT.

### 5. Add to CI in consuming apps

```yaml
# .github/workflows/ci.yml  (in consuming app)
- name: Setup Node
  uses: actions/setup-node@v4
  with:
    node-version: 20
    registry-url: "https://npm.pkg.github.com"

- name: Install
  run: npm ci
  env:
    NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

---

## Updating the Package

### How a change flows from this repo to all consuming apps

```
1. Make component changes in src/components/ui/
       ↓
2. Create a changeset:
   npx changeset
   # choose: patch / minor / major
   # write: "Button: add ghost variant"
       ↓
3. Commit and push to main
       ↓
4. publish.yml CI opens a "Release PR" automatically
       ↓
5. Merge the Release PR
       ↓
6. publish.yml publishes @zwing/ui@x.y.z to GitHub Packages
       ↓
7. repository_dispatch fires to all consumer repos
       ↓
8. Each consumer gets a PR: "chore: update @zwing/ui to x.y.z"
       ↓
9. Consumer team reviews + merges on their schedule
```

### Version bump rules

| What changed | Bump type | Example |
|---|---|---|
| Bug fix, minor token tweak | `patch` | `0.1.0 → 0.1.1` |
| New component or variant | `minor` | `0.1.0 → 0.2.0` |
| Renamed or removed prop | `major` | `0.1.0 → 1.0.0` |

---

## Troubleshooting

### `npm install` fails with 401

```bash
# Check your .npmrc has the right token
cat ~/.npmrc | grep npm.pkg.github.com

# Token needs read:packages scope
# Generate a new one at: github.com/settings/tokens
```

### Tailwind classes not working in consuming app

```ts
// Make sure tailwind.config.ts includes:
content: [
  "./node_modules/@zwing/ui/dist/**/*.js",
]
```

### `"use client"` errors in Next.js

All `@zwing/ui` components are Client Components. If you see this error, make
sure you're importing them inside a file that has `"use client"` at the top, or
inside another Client Component.

### Font not loading (components render with system font)

Make sure `--font-ibm-plex-sans` CSS variable is set on `<html>` — see Step 4 above.

### Git dep installs old version after changes

```bash
# Force npm to re-fetch from git
npm install github:YOUR_ORG/zwing-ui --force
# or delete and reinstall:
rm -rf node_modules/@zwing && npm install
```

---

## Related Docs

- [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) — Full architecture, Figma sync pipeline, CI/CD
- [`CHANGELOG.md`](./CHANGELOG.md) — Auto-generated version history
- [GitHub Packages docs](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry)
- [Changesets docs](https://github.com/changesets/changesets)
