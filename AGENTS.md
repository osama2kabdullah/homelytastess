
# AI Development Guidelines

## Project
Next.js e-commerce storefront using TypeScript, Tailwind CSS, and shadcn/ui.

## Design Principles
- Build a premium, modern e-commerce experience.
- Mobile-first and fully responsive.
- Prioritize conversion, usability, and accessibility.
- Maintain consistent spacing, typography, colors, and border radii.
- Avoid generic AI-generated website aesthetics.
- Use clean layouts and intentional visual hierarchy.

## Component Rules
- Reuse existing components before creating new ones.
- Use shadcn/ui for accessible UI primitives.
- Store reusable storefront components in components/storefront.
- Store layout components in components/layout.
- Use Lucide icons.
- Avoid unnecessary dependencies.
- Keep components modular and maintainable.

## Styling Rules
- Use Tailwind CSS.
- Follow docs/design-system.md.
- Never introduce arbitrary colors when design tokens exist.
- Maintain consistent responsive breakpoints.
- Avoid unnecessary inline styles.

## Documentation
Before implementing a new UI pattern, check:
- docs/design-system.md
- docs/component-guidelines.md

Update documentation when introducing new reusable patterns.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
