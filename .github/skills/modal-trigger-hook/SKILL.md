---
name: modal-trigger-hook
description: Create triggerable modal dialogs using this project's reusable hook and module-level subscription pattern. Use when adding a new confirmation, form, or workflow modal that should be opened from other components.
---

# Triggerable modal pattern

Build modals as reusable features whose state is controlled through a hook or exported trigger function, following the patterns in:

- `components/modals/auth-modal/use-auth-modal.tsx`
- `components/modals/confirmation-modal/use-confirmation.ts`
- `components/modals/auth-modal/auth-modal.tsx`
- `components/modals/confirmation-modal/confirmation-modal.tsx`

## Structure and ownership

- Create a feature folder under `components/modals/<modal-name>/`.
- Keep the dialog UI in a modal component and state/trigger logic in a colocated `use-<modal-name>.ts(x)` module.
- Mark modules that use React hooks or client state with `"use client"`.
- Use the project's shadcn dialog, button, input, and other existing UI components. If a required primitive is missing, add it with `npx shadcn add <component>` and follow the configured `base-nova` style.
- Mount the modal once in its owner scope. Use `components/providers.tsx` for app-wide modals or the owning page (for example, `SettingsPage`) for feature-scoped dialogs. Callers should use the trigger API; do not render a second modal beside each trigger.
- Keep modal-specific state and behavior out of unrelated pages. Consumer components should only call the public trigger API and handle its documented result.

## Hook and state pattern

- Define explicit types for modal state, payload, and a discriminated union of actions. Use a reducer when there are multiple transitions or modes.
- For cross-component triggering, follow the existing module-level store pattern: keep a typed `memoryState` and listener list in the client module; dispatch actions to update memory and notify subscribers.
- The hook subscribes in `useEffect`, initializes from the current memory state, and removes its listener on cleanup. Keep the effect dependencies stable so the same subscriber is not needlessly re-registered on every state change.
- Export a small, typed API. Use names such as `openDialog`/`closeDialog` for stateful dialogs, or an imperative function such as `requireConfirmation` when callers need to await a result. Use correctly spelled hook and function names in new code.
- Prefer simple, explicit outcomes. If returning a promise, define and document what confirm, cancel, and dismiss resolve to, and ensure every exit path resolves it exactly once.
- Keep state payloads small and specific to the modal. Avoid storing unrelated app state or introducing a queue/global modal framework unless the feature requires it.

## Dialog behavior and accessibility

- Render from hook state and keep `open` and `onOpenChange` behavior synchronized. Escape, outside-click, close buttons, cancel buttons, and confirm buttons must follow the same documented dismissal semantics.
- Include an accessible title and description where useful. Use semantic buttons, visible focus states, and clear action labels; distinguish destructive actions with the existing destructive button variant.
- Disable or guard actions while pending when duplicate submission would be harmful. Surface action failures through existing project feedback patterns instead of silently closing the dialog.
- Test the important transitions: initial closed state, opening with the expected payload, confirmation/cancellation, dismissal, and listener cleanup.

## Completion

- Check nearby modal implementations and shared providers before editing to avoid duplicate mounts or competing state patterns.
- Run the smallest relevant check, typically `npm run lint`, and verify that the trigger still opens the single mounted dialog.
