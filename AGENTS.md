<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Portfolio monorepo

pnpm + Turborepo. Next.js 16 App Router, React 19, Tailwind v4, shadcn (`base-nova`, Base UI). Read `docs/design.md` before any UI work. Next.js is installed under `apps/web/node_modules/next`, not the repo root.

## Workspace

| Path                         | Package                        | Owns                                                         |
| ---------------------------- | ------------------------------ | ------------------------------------------------------------ |
| `apps/web`                   | `web`                          | Routes, page sections, app-only components                   |
| `packages/ui`                | `@workspace/ui`                | shadcn primitives, `cn`, `globals.css`                       |
| `packages/motion`            | `@workspace/motion`            | GSAP setup, shared motion hooks. **Not scaffolded yet**      |
| `packages/design-tokens`     | `@workspace/design-tokens`     | Tokens derived from `docs/design.md`. **Not scaffolded yet** |
| `packages/eslint-config`     | `@workspace/eslint-config`     | Shared ESLint configs                                        |
| `packages/typescript-config` | `@workspace/typescript-config` | Shared tsconfigs                                             |

- `motion` and `design-tokens` are empty directories with no `package.json`. Do not import them until they have a manifest, `exports`, `lint` and `typecheck` scripts, and a `workspace:*` entry in each consumer.
- Until `motion` exists, GSAP code lives in `apps/web`, which holds the `gsap`, `@gsap/react` and `lenis` dependencies.
- Packages never import from `apps/*`.

## shadcn components

Run from the repo root:

```bash
pnpm dlx shadcn@latest add <name> -c apps/web
```

Primitives land in `packages/ui/src/components`; blocks may also add files to `apps/web/components`. Import by subpath, there is no barrel: `import { Button } from "@workspace/ui/components/button"`. Review the diff before using `--overwrite`.

## File separation

- `thing.types.ts`: types and discriminated unions only, no runtime code.
- `thing.utils.ts`: pure functions and constants. No JSX, hooks or DOM access.
- `thing.tsx`: JSX, props and hook calls only. Move types and logic to the files above.
- `thing-switcher.tsx`: picks a variant with an explicit `switch` on a discriminant. No component lookup maps, nested ternaries or `default: return null`.

```tsx
export function SectionSwitcher({ section }: SectionSwitcherProps) {
  switch (section.kind) {
    case "hero":
      return <HeroSection {...section} />
    case "project":
      return <ProjectSection {...section} />
    default: {
      const unhandled: never = section
      throw new Error(`Unhandled section: ${JSON.stringify(unhandled)}`)
    }
  }
}
```

CLI-generated files in `packages/ui/src/components` are exempt; do not split them.

## Motion contract

- Use `useGSAP()` from `@gsap/react` in `"use client"` components, never `useEffect`, and always pass `{ scope: ref }`. It reverts animations and ScrollTriggers on unmount.
- Wrap animations created later (events, timers) in `contextSafe()`. Remove manual listeners in the returned cleanup, and destroy Lenis and its ticker callback there too.
- Create motion only inside the `no-preference` query. With reduced motion, content is visible in its final state and Lenis is off. Never hide content in CSS that only GSAP reveals.
- CSS transitions need `motion-reduce:` handling. Durations and easings come from `docs/design.md`: no decorative loops, no layout shift.

```tsx
gsap.registerPlugin(useGSAP) // module scope

useGSAP(
  () => {
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-reveal]", { autoAlpha: 0, duration: 0.2 })
    })
  },
  { scope: containerRef }
)
```

## Fonts

Use only Red Hat Display, Commissioner and Source Code Pro. Banned: Space Grotesk, Instrument Serif, Geist, Syne, Fraunces, Inter.

## Verification

Run all three from the repo root before calling work done:

```bash
pnpm turbo typecheck
pnpm turbo lint
pnpm turbo build
```

ESLint uses `only-warn`, so lint exits 0 even with problems: read the output and leave no new warnings. There is no test runner yet.
