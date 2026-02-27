# Figma → Storybook via Figma MCP

Instead of a script, we use the **official Figma MCP server** so Claude can
read your Figma file directly and generate components + stories automatically.

## Setup (one-time)

### Option A — Remote Server (recommended, no desktop app needed)

```bash
# Add Figma MCP to Claude Code (user scope = works across all projects)
claude mcp add --scope user --transport http figma https://mcp.figma.com/mcp
```

Then in Claude Code, run `/mcp`, select **figma → Authenticate**, and approve
access. You're done — no tokens to manage.

### Option B — Desktop Server (needs Figma desktop app)

1. Open Figma desktop app → open any file
2. Press **Shift+D** to enter Dev Mode
3. In the inspect panel, click **Enable desktop MCP server**
4. Add to Claude Code:

```bash
claude mcp add --transport http figma-desktop http://127.0.0.1:3845/mcp
```

## Workflow

Once the MCP is connected, just paste a Figma frame/component URL into the
chat and ask Claude to:

- Extract design tokens (colors, typography, spacing)
- Generate React + Tailwind components
- Create Storybook stories with all variants

Example prompt:
> "Here is my Figma frame: https://figma.com/design/Otakgi6LqCzOpEzKkZS8Xx/...
> Please extract the Button component and create a Storybook story."

## Rate Limits

| Plan | Limit |
|------|-------|
| Starter / View seat | 6 tool calls / month |
| Dev / Full seat (Professional+) | Tier 1 REST API limits |
