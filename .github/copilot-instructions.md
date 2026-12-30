# Copilot instructions

## Project conventions

- This project uses the Next.js App Router, TypeScript, React, Tailwind CSS, shadcn/ui, NextAuth, and Prisma.
- Use the `@/` path alias for project imports.
- Keep changes focused and follow the existing file, naming, formatting, and UI patterns.
- Before implementing Next.js features, consult the guides bundled with the installed version under `node_modules/next/dist/docs/`. Follow those guides when APIs or conventions differ from older Next.js examples.

## Next.js and React

- Keep pages and layouts as Server Components by default. Add `"use client"` only where state, effects, event handlers, browser APIs, or client hooks are needed; keep the client boundary as small as practical.
- Fetch data close to its source in Server Components. Do not send secrets or server-only data to Client Components.
- Use the App Router file conventions under `app/`. Use `next/link` for internal navigation and the framework's image and font features where appropriate.
- Treat request-time APIs and route props according to the installed Next.js docs; await asynchronous APIs such as `cookies()`, `headers()`, `params`, and `searchParams` where required.
- Put interactive behavior in Client Components and pass serializable data across the Server/Client boundary.
- Use loading, error, and empty states where relevant. After mutations, revalidate or refresh affected UI using the appropriate Next.js cache APIs.

## Server Actions

- Put server actions in the `actions/` directory, organized by feature (for example, `actions/account/`). Do not place new actions in page or component files.
- Mark action modules with `"use server"` at the top. Export asynchronous server functions from those modules.
- Treat every action as a public server endpoint: validate inputs and check authentication and authorization inside the action before reading or mutating protected data.
- Return the project's `ServerActionResponse<T>` shape for expected success and validation/business errors. Keep return values serializable. Do not hide unexpected failures behind success-shaped responses.
- For Client Components that invoke an action, use `useServerAction` from `hooks/use-server-action.ts`:

  ```tsx
  const { call, loading, result } = useServerAction(myAction);
  ```

- Use `call(...args)` to invoke the action and use `loading` to prevent duplicate submissions or show pending UI. `call` resolves to the action's `data` or `null`; the hook displays error toasts for `status: "error"`, success toasts when a message title is provided, and calls `router.refresh()` when `requireRefresh` is true.
- The hook does not swallow thrown exceptions. Handle unexpected failures where appropriate or allow the application's error handling to surface them; do not assume they become an error-shaped result.
- Keep action and response types explicit. Prefer `import type` for type-only imports.

## shadcn/ui and styling

- For user-facing page and component design, follow `.github/skills/professional-frontend-design/SKILL.md` to keep the visual system consistent across routes.
- For new triggerable modals, follow `.github/skills/modal-trigger-hook/SKILL.md`.
- Reuse components from `components/ui/` before creating new primitives or adding another UI library.
- If a needed shadcn component is not present, add it with the project's installed CLI (`npx shadcn add <component>`), then use the generated component from `components/ui/`. Do not manually copy an unrelated version of a component.
- Respect `components.json`: the project uses the `base-nova` style, Tailwind CSS variables in `app/globals.css`, Phosphor icons, and the configured `@/components`, `@/ui`, and `@/hooks` aliases.
- Compose existing UI primitives and variants; keep visual changes consistent with the surrounding feature. Avoid one-off primitives or new dependencies when the existing shadcn setup is sufficient.

## Data and authentication

- Use the shared Prisma client from `lib/prisma.ts`; update `prisma/schema.prisma` for schema changes and preserve compatibility with the configured Prisma 7 client generator and PostgreSQL adapter.
- Keep authentication checks on the server. Do not trust client-provided user identifiers or authorization state.
- The project currently has no organization or project membership models or auth handling; do not reintroduce them unless a task explicitly requires that functionality.

## Validation

- Run the smallest relevant check for the change. Available project scripts include `npm run lint` and `npm run build`.
- For Prisma schema changes, run `npx prisma validate` and regenerate the Prisma client with `npx prisma generate`.
- Do not add test or build tooling unless the task requires it.
