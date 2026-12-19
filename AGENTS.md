AGENTS.md

## Git & Ship Workflow

- **Never commit directly to `main`.**
- Always ship changes via `pnpm ship` (`scripts/ship.sh`), which creates a GitHub issue, checks out `issue<N>`, commits, pushes, and opens a PR against `main`.
- `scripts/ship.sh` auto-stages `src/ public/ .github/ scripts/ package.json pnpm-lock.yaml next.config.ts` only when nothing is staged. Pre-stage any extra files (e.g., `.gitignore`, `AGENTS.md`) before running `pnpm ship`.

## Package Manager & Lockfile Formatting

- Always use `pnpm` (never `npm`, to avoid generating `package-lock.json`).
- After any dependency change (`pnpm add` / `pnpm remove`), run `pnpm exec prettier --write pnpm-lock.yaml` so CI's `pnpm format:check` passes.

## Pre-Ship Checks

- Run `pnpm lint`, `pnpm format:check` (or `pnpm exec prettier --check` on touched files), and `pnpm build` before shipping.
- Verify UI changes in both **light and dark** modes and at **desktop (`1280x900`)** and **mobile (`375x667`)** viewports.

## UI & Motion Conventions

- Use theme tokens from `src/app/globals.css` (`bg-background`, `bg-card`, `border-border`, `text-foreground`, `text-muted-foreground`, `--accent`) for light/dark parity.
- Respect `useReducedMotion()` from `motion/react` on all animations.

## Design Inspiration

- Reference template: `https://ui.aceternity.com/template-preview/startup-landing-page-template`

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
