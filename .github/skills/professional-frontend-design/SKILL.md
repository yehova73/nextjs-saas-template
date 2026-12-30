---
name: professional-frontend-design
description: Design or refine user-facing pages and components while preserving this project's visual system. Use for new pages, UI redesigns, responsive layouts, and cross-route consistency work.
---

# Professional frontend design

Create polished, usable interfaces that feel like one coherent product. Improve hierarchy and clarity without inventing a new visual language for each page.

## Before changing UI

1. Inspect the target route, its parent layouts, nearby pages, and shared components. Identify what should remain consistent and what the task specifically asks to change.
2. Check `app/globals.css`, `components.json`, and the relevant components in `components/ui/` before adding styles or primitives.
3. Reuse the existing page shell, navigation, headers, forms, cards, buttons, dialogs, and spacing patterns. Do not duplicate shared layout elements inside a page.

## Project visual system

- Use the shadcn `base-nova` components and the project's existing Tailwind CSS v4 setup. Prefer semantic theme utilities such as `bg-background`, `text-foreground`, `bg-card`, `text-muted-foreground`, `border-border`, and `ring-ring`.
- Use `DashboardPageHeader` only for dashboard routes; public pages should not inherit dashboard-specific chrome. Use shadcn `Card` components for page content where appropriate so routes share a consistent structure.
- Respect the CSS variables in `app/globals.css` for light and dark themes. Do not add arbitrary colors, one-off theme palettes, or hard-coded light-only surfaces where a theme token exists.
- Keep typography consistent with the configured `font-heading`, `font-sans`, and `font-serif` families. Establish hierarchy with size, weight, and spacing rather than adding decorative text treatments.
- Follow the configured `components.json` aliases, `base-nova` style, and Phosphor icon preference. Reuse icons already used in a feature when that better preserves consistency.
- Reuse components from `components/ui/`. If a needed shadcn component is missing, add it with `npx shadcn add <component>` and use the generated component; do not copy a component from a different shadcn style or add another UI library unnecessarily.
- Prefer shared tokens and reusable components for repeated patterns. If a truly shared design token needs to change, update it centrally and keep both light and dark themes coherent; do not modify global styles for a local one-off.

## Layout and responsive behavior

- Give each page a clear primary heading, readable content hierarchy, and an obvious primary action where appropriate.
- Align content to the existing shell and use a deliberate, repeatable spacing rhythm. Avoid arbitrary offsets, inconsistent gutters, and nested containers that unnecessarily constrain content.
- Design from narrow screens upward. Check that layouts reflow instead of overflow, controls remain usable, and text does not become cramped at mobile widths.
- Use responsive Tailwind utilities and existing layout conventions. Avoid fixed widths or heights unless the component genuinely requires them.
- Keep visual emphasis intentional. Do not add gratuitous gradients, glass effects, shadows, animation, decorative badges, or imagery when they do not serve the page's content or established style.

## Components and interaction

- Use semantic HTML and the existing UI primitives. Keep interactive controls identifiable, keyboard-operable, and visibly focused.
- Provide labels for inputs; do not rely on placeholder text as the only label. Preserve accessible names for icon-only controls.
- Maintain readable contrast in both themes and respect reduced-motion preferences when adding animation.
- Design the full interaction lifecycle where applicable: default, hover, focus, active, disabled, loading, success, error, and empty states. Do not leave an action without useful feedback.
- Preserve existing behavior and route conventions while improving presentation. Keep client-side code limited to components that require interactivity.

## Review before finishing

- Compare the page against its neighboring routes and shared shell. Reuse repeated patterns instead of styling each route independently.
- Check the result at mobile and desktop widths; if browser preview tools are available, use them to inspect the rendered UI and interactive states.
- Run the smallest relevant validation, typically `npm run lint`; use `npm run build` when the scope or risk warrants it.
- Report any visual or behavioral limitations that could not be verified rather than claiming an unobserved result.
