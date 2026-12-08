<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Working on swiftcn

A shadcn/ui registry of Base UI components styled like SwiftUI on macOS 26, plus a static
showcase (Next.js, `output: "export"`).

- Components: `registry/swiftcn/ui/*.tsx`. Helpers: `registry/swiftcn/lib/` (`cn`, `icons`, `keys`).
  Import between them as `@/registry/swiftcn/...` so the shadcn CLI can rewrite the paths.
- Use the library's `cn` (`@/registry/swiftcn/lib/cn`), never `@/lib/utils`: plain tailwind-merge
  drops `text-callout` next to `text-label`. Add new text styles, shadows or radii to its config.
- Base UI parts take `className` as a string or a function; components accept a string only
  (`Omit<…Props, "className"> & { className?: string }`).
- Theme: edit `registry/swiftcn/theme/tokens.mjs`, never `app/swiftcn.css` (generated).
- New item: add the file, add it to `scripts/registry-items.mjs`, show it in `app/showcase.tsx`.
- Look and feel: follow OpenBoard's `Theme.swift` (glass capsule heights 24/28/34, padding 0.42 ×
  height, disabled 0.45 opacity, press scale 0.97). Arrow cursor on controls, accent focus ring.
- Done when `pnpm lint`, `pnpm typecheck` and `pnpm build` pass and you looked at the showcase in
  light and dark (`?appearance=dark`).
