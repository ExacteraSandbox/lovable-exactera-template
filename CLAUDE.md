# Exactera Lovable Template

Lovable project template pre-configured with the Exactera design system (shadcn/ui components with Exactera branding).

## Dev Commands

```bash
npm install        # Install dependencies
npm run dev        # Start dev server on port 8080
npm run build      # Production build
npm run lint       # ESLint check
npm run preview    # Preview production build
```

## Architecture

- **Entry point**: `src/main.tsx` → `src/App.tsx`
- **Routing**: React Router DOM with `BrowserRouter`. Routes in `App.tsx`.
  - `/` → `src/pages/Index.tsx`
  - `*` → `src/pages/NotFound.tsx`
- **Path alias**: `@/` maps to `src/`
- **State**: React Query for server state, React Hook Form + Zod for forms
- **Styling**: Tailwind CSS with CSS custom properties (design tokens in `src/index.css`)

## Directory Structure

```
src/
├── assets/           # SVG logos (Exactera_logo.svg, Logo_icon.svg)
├── components/ui/    # shadcn/ui components (49 files)
├── hooks/            # use-toast.ts, use-mobile.tsx
├── lib/              # utils.ts (cn helper)
├── pages/            # Route pages
├── App.tsx           # Root component with providers + router
├── main.tsx          # React DOM entry
└── index.css         # Design tokens (colors, spacing, typography, shadows)
```

## Exactera Design System

### Color Tokens (HSL in index.css)

| Token | Color | Hex Equivalent |
|-------|-------|----------------|
| `--primary` | Navy | #232A5C |
| `--secondary` | Teal | ~#14B8A6 |
| `--success` | Green | ~#4CAF50 |
| `--warning` | Amber | ~#F59E0B |
| `--error` | Red | ~#E57373 |
| `--info` | Blue | ~#4B83E8 |

Each color has a full scale (50–900) available via Tailwind: `bg-primary-50`, `text-error-600`, etc.

### Customized Components (5 files)

These have Exactera-specific variants beyond vanilla shadcn/ui:

1. **`button.tsx`** — 12 variants: primary, primary-positive, primary-destructive, outlined, outlined-positive, outlined-destructive, text, text-positive, text-destructive, link, link-positive, link-destructive. 3 sizes: sm, default, lg.
2. **`input.tsx`** — States: default, error, warning, success. Sizes: sm, md, lg. Props: label, helperText, validationMessage, iconLeft, iconRight.
3. **`badge.tsx`** — Variants: default, secondary, destructive, outline, success, warning, neutral.
4. **`tabs.tsx`** — Exactera styling with primary active state, dividers between tabs.
5. **`toast.tsx`** — Variants: default, info, success, warning, destructive. Each has a colored icon circle.

### Vanilla Components (44 files)

All other `src/components/ui/` files are standard shadcn/ui using the Exactera token system. They automatically pick up Exactera colors via CSS variables.

### Typography

Font: Inter. Scale defined as CSS variables:
- `--font-display-lg` (3.5rem) through `--font-caption` (0.75rem)
- Each has `-weight` and `-line` variants

### Spacing

Rule of 8: `--spacing-1` = 0.5rem (8px), `--spacing-2` = 1rem (16px), etc.
Available via Tailwind: `p-1` = 8px, `p-2` = 16px.

### Dark Mode

Full dark mode support via `.dark` class (configured in `tailwind.config.ts` as `darkMode: ["class"]`).

## Updating Design Tokens from Figma

Use the Figma MCP server to pull latest tokens from the Figma Library 3.0 file, then update `src/index.css` and `tailwind.config.ts` accordingly.
