# Exactera Lovable Template

A GitHub template repository for creating new [Lovable](https://lovable.dev) prototypes with Exactera branding out of the box.

## What's Included

- **49 shadcn/ui components** in `src/components/ui/` — 5 customized with Exactera variants (button, input, badge, tabs, toast), 44 vanilla
- **Exactera design tokens** — Navy primary (#232A5C), Teal secondary, full semantic color scales (success, warning, error, info), typography, spacing, shadows
- **Dark mode support** — Complete dark theme via CSS class toggle
- **Standard Lovable scaffold** — Vite + React + TypeScript + Tailwind + React Router + React Query

## Creating a New Prototype

1. Click **"Use this template"** → **"Create a new repository"** on GitHub
2. Name your repo and create it in `ExacteraSandbox`
3. Connect the new repo to Lovable (Settings → GitHub)
4. Start building — all components automatically use Exactera branding

## Quick Reference: Color Palette

| Token | Usage | Tailwind Class |
|-------|-------|----------------|
| Primary (Navy) | Main actions, headers | `bg-primary`, `text-primary` |
| Secondary (Teal) | Secondary actions | `bg-secondary`, `text-secondary` |
| Success (Green) | Positive states | `bg-success`, `text-success-700` |
| Warning (Amber) | Caution states | `bg-warning`, `text-warning-700` |
| Error (Red) | Error states, destructive | `bg-error`, `text-error-700` |
| Info (Blue) | Informational | `bg-info`, `text-info-700` |
| Neutral (Gray) | Borders, muted text | `bg-neutral-100`, `text-neutral-600` |

Each color has shades 50–900: `bg-primary-50`, `bg-primary-100`, ..., `bg-primary-900`.

## Development

```bash
npm install
npm run dev      # http://localhost:8080
npm run build    # Production build
```

## Updating Design Tokens

Design tokens come from the [Exactera Figma Library 3.0](https://www.figma.com). To update:

1. Use Claude Code with the Figma MCP server to read the latest token values
2. Update `src/index.css` (CSS custom properties) and `tailwind.config.ts` (Tailwind mappings)
3. The 5 customized components may need variant updates if new styles are added

## Architecture

- **Vite** + **React 18** + **TypeScript** + **SWC**
- **Tailwind CSS 3** with CSS custom properties for theming
- **shadcn/ui** components with `class-variance-authority` for variants
- **React Router DOM** for client-side routing
- **React Query** for server state management
- **React Hook Form** + **Zod** for form handling
