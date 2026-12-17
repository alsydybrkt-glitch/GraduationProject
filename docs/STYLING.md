# Styling architecture

Tailwind CSS v4 (CSS-first) + semantic CSS variables. One source of truth: `src/styles/`.

## Layout of `src/styles/`

| Path                                                                             | Responsibility                                                                                                                                                                                                     |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `index.css`                                                                      | Single entry, imported by `app/globals.css`. Defines import order.                                                                                                                                                 |
| `foundations/tokens.css`                                                         | Theme-independent tokens (`@theme`): fonts, type scale, radius, shadows, motion, z-index, layout, breakpoints (`shell` 960, `wide` 1100, `xs` 520, `2xs` 380).                                                     |
| `foundations/typography.css`, `reset.css`, `accessibility.css`, `animations.css` | Heading scale, minimal reset, focus ring + reduced motion, shared keyframes.                                                                                                                                       |
| `themes/dark.css`, `themes/light.css`                                            | The same token names with theme values. Dark is the default (`:root`), light is `[data-theme="light"]`.                                                                                                            |
| `themes/theme.css`                                                               | Maps variables to Tailwind utilities (`bg-background`, `text-muted-foreground`, `border-border`, `ring-ring`, `bg-overlay`, ...).                                                                                  |
| `base/`                                                                          | Document defaults, element defaults (tables, `kbd`), scrollbars, icon base, Arabic/RTL adjustments. This and `foundations/`, `themes/` are the only authored CSS; everything else is Tailwind utilities in markup. |
| `utilities/custom-utilities.css`                                                 | Small custom `@utility` helpers.                                                                                                                                                                                   |

## Rules

1. Colours come from semantic tokens only (`bg-card`, `text-danger-text`). Never hardcode hex/rgba. For tints use `bg-primary/14` or `rgb(var(--primary-rgb) / .14)`.
2. Use the shared type, radius, shadow, motion, and spacing scales before writing arbitrary numeric values. When a reusable value is missing, add it to `foundations/tokens.css` and consume it through a utility; do not define one-off component tokens.
3. Status colours (`success`, `warning`, `destructive`, `info`) are never brand colours. Severity uses `--severity-*` (text/fills) and `--chart-*` (SVG/charts).
4. Breakpoints: `max-sm` (640, phones), `max-shell` (960, sidebar becomes a drawer), `max-wide` (1100), `max-xs` (520), `max-2xs` (380).
5. Primitives live in `components/ui/` and use CVA + `cn()`. Marker classes (`btn`, `card`, `pill`, `field`, `acts`, ...) stay only as selector hooks for descendant utilities such as `max-sm:[&_.btn]:flex-1`; never write CSS for them.
6. Theme: `data-theme` on `<html>`, set before paint by `lib/theme/theme.ts` (`THEME_INIT_SCRIPT`), managed by `providers/theme-provider.tsx` (`useTheme()`), persisted under `intelliscan-theme` (`light | dark | system`, default `dark`). The light theme uses a dark navy sidebar; the dark theme retains its burgundy sidebar palette.
7. Tailwind v4 has no theme namespace for z-index or transition duration: use `z-[var(--z-modal)]`, `duration-150/200`.
8. Arabic: never set letter-spacing in RTL (base/rtl.css forces `0 !important`); use logical utilities (`ps-`, `me-`, `start-`, `end-`).

## Component folders

`components/ui` (primitives) - `components/shared` (branding, data-display, feedback, language switcher) - `components/layouts` (shell, sidebar, topbar, navigation) - `features/*` (feature-owned presentation).

## Page layout system

Signed-in and admin routes inherit their content boundary and page rhythm from `AppShell`. `ContentContainer` centers content using the existing `--container-page` token; `PageContainer` applies the shared `--page-gap`. Both are composed in `components/layouts/app-shell.tsx`, so route pages do not need their own outer width or padding wrappers.

- Use `PageHeader` for a title with optional breadcrumbs, description, and actions.
- Use `PageSection` for a labeled or headed group of related page content.
- Use `ResponsiveGrid` for repeated grid layouts. Its `columns` prop accepts a count or responsive counts (`base`, `xs`, `sm`, `md`, `shell`, `wide`); `gap="page"` uses page rhythm, otherwise it uses the shared card-grid gap.
- Layout spacing is centralized in `foundations/tokens.css`: `--gut` drives shell/content horizontal padding, `--page-gap` controls page rhythm, and `--card-gap` controls grid spacing. Content maximum width continues to use the existing `--container-page` token.

Example:

In a signed-in route, compose the page content like this; the shell already provides `PageContainer` and the topbar `PageHeader`:

```tsx
<PageSection title="Recent activity">
  <ResponsiveGrid columns={{ base: 1, md: 2, wide: 3 }}>{/* Cards */}</ResponsiveGrid>
</PageSection>
```

Use `PageContainer` explicitly only in layouts outside that shell. Public and authentication layouts remain separate because they have distinct full-page compositions.

## Checking your work

- `npm run build` compiles the stylesheet; Tailwind silently drops unknown utilities, so also grep the generated CSS for any class you add.
- Light theme contrast pairs were verified against WCAG AA (see `themes/*.css`); re-check when adding a token pair.
