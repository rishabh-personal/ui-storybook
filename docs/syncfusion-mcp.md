# Syncfusion MCP Server — Setup Guide

> The **Syncfusion MCP server** gives Claude real-time context about Syncfusion component APIs — props, events, toolbar items, chart series types, CSS classes — so it generates accurate Vue (and React/TypeScript) code without hallucinating option names.

---

## What Is It?

Syncfusion publishes **framework-specific MCP servers** that connect to Claude Code and Claude Desktop. The servers expose:

- Complete component prop schemas
- Event handler signatures
- Toolbar item names and configurations
- Theming CSS variables
- Live documentation snippets

For this repo (`@zwing/vue-ui`), we use the **TypeScript MCP server** — it covers all `@syncfusion/ej2-*` packages including `ej2-vue-*`.

---

## API Key Setup (Required)

The Syncfusion MCP server requires your **Syncfusion License Key** to authenticate.

### Step 1 — Get your key

1. Log in at https://www.syncfusion.com/account/downloads
2. Go to **License & Downloads → License Key**
3. Copy the key for your plan (Community / Trial / Commercial)

> **Free community license**: If annual revenue < $1M USD, you qualify.
> Apply at https://www.syncfusion.com/products/communitylicense

### Step 2 — Set it as an environment variable

Add to your shell profile so it's available every session:

```bash
# ~/.zshrc  or  ~/.bashrc
export SYNCFUSION_LICENSE_KEY="YOUR_LICENSE_KEY_HERE"
```

Then reload:
```bash
source ~/.zshrc   # or source ~/.bashrc
```

### Step 3 — Verify

The `.mcp.json` in this project already reads it automatically:

```json
{
  "mcpServers": {
    "syncfusion-typescript": {
      "command": "npx",
      "args": ["-y", "@syncfusion/typescript-assistant@latest"],
      "env": {
        "SYNCFUSION_LICENSE_KEY": "${SYNCFUSION_LICENSE_KEY}"
      }
    }
  }
}
```

Claude Code picks up your shell env when it starts, so `${SYNCFUSION_LICENSE_KEY}` resolves to the value you set above.

> ⚠️ **Never** paste the key directly into `.mcp.json` or commit it to git.
> `.env` and `.env.secrets` files are already gitignored in this repo.

### For CI (GitHub Actions)

Add the key as a GitHub Actions secret:

```
Settings → Secrets → New repository secret
Name:  SYNCFUSION_LICENSE_KEY
Value: YOUR_LICENSE_KEY_HERE
```

Then in any workflow that uses Syncfusion:

```yaml
- name: Build Vue UI
  working-directory: packages/vue-ui
  run: npm run build:lib
  env:
    SYNCFUSION_LICENSE_KEY: ${{ secrets.SYNCFUSION_LICENSE_KEY }}
```

### For team members

Each developer sets the env var in their own shell profile. The key itself is distributed securely (e.g., via 1Password, Notion, or your team's secrets manager) — **never via git**.

---

## Setup in Claude Code (this project)

The MCP server is already configured in `.mcp.json` at the repo root. Once your `SYNCFUSION_LICENSE_KEY` env var is set (Step 2 above), Claude Code will activate the server automatically.

Restart Claude Code after setting the env var. You'll see `syncfusion-typescript` listed in active MCP servers.

To verify it's active, run:
```bash
npx @syncfusion/typescript-assistant --version
```

---

## Manual Setup (Claude Desktop)

Add this to your `claude_desktop_config.json`:

**macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`
**Windows:** `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "syncfusion-typescript": {
      "command": "npx",
      "args": ["-y", "@syncfusion/typescript-assistant@latest"],
      "env": {}
    }
  }
}
```

Restart Claude Desktop after saving.

---

## Setup for Other Frameworks

If your team uses React or Angular alongside Vue, add the relevant server:

```json
{
  "mcpServers": {
    "syncfusion-react": {
      "command": "npx",
      "args": ["-y", "@syncfusion/react-assistant@latest"]
    },
    "syncfusion-angular": {
      "command": "npx",
      "args": ["-y", "@syncfusion/angular-assistant@latest"]
    },
    "syncfusion-typescript": {
      "command": "npx",
      "args": ["-y", "@syncfusion/typescript-assistant@latest"]
    }
  }
}
```

---

## How to Use

Once the MCP is active, ask Claude naturally:

### Add a new chart type
```
"Add a ZwingPieChart component using @syncfusion/ej2-vue-charts
with support for doughnut mode and data labels"
```

### Extend the RTE toolbar
```
"Add table editing and emoji picker to ZwingRTE's default toolbar"
```

### Build a DateRange picker
```
"Create a ZwingDateRangePicker.vue that wraps Syncfusion's
DateRangePickerComponent with v-model support"
```

### Get component props
```
"What props does Syncfusion's SliderComponent accept for
configuring custom tick marks?"
```

The MCP server answers from live Syncfusion documentation — Claude won't guess.

---

## Syncfusion License

Syncfusion requires a **license key** in production. In the `@zwing/vue-ui` package, the key should be set at app startup in consuming apps:

```typescript
// main.ts (in consuming Vue app)
import { registerLicense } from "@syncfusion/ej2-base";
registerLicense("YOUR_SYNCFUSION_LICENSE_KEY");
```

Get a free community license (if revenue < $1M/yr) at:
https://www.syncfusion.com/products/communitylicense

Add the key to your CI secret as `SYNCFUSION_LICENSE_KEY`.

---

## Useful Links

| Resource | URL |
|----------|-----|
| Syncfusion Vue 3 docs | https://ej2.syncfusion.com/vue/documentation |
| Syncfusion MCP announcement | https://www.syncfusion.com/explore/ai-coding-assistants/ |
| Chart component API | https://ej2.syncfusion.com/vue/documentation/chart/getting-started |
| Inputs API | https://ej2.syncfusion.com/vue/documentation/datepicker/getting-started |
| RTE API | https://ej2.syncfusion.com/vue/documentation/rich-text-editor/getting-started |
| Theme customization | https://ej2.syncfusion.com/vue/documentation/appearance/theme-studio |
