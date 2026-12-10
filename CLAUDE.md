# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

Arcade Vault is a platform for playing games online and competing for the highest score. `README.md` is written in Spanish.

The project follows Spec Driven Design through the `/spec` and `/spec-impl` skills from https://github.com/Klerith/fernando-skills, installed with `npx skills@latest add Klerith/fernando-skills`. Write a spec with `/spec` before implementing a feature with `/spec-impl`. If those skills are not available, say so before implementing.

## Commands

Use npm (`package-lock.json` is committed).

```bash
npm run dev                          # dev server at http://localhost:3000
npm run build                        # production build
npm run start                        # serve the production build
npm run lint                         # ESLint on the whole project
npm run lint -- app/page.tsx         # ESLint on one file
npx next typegen && npx tsc --noEmit # type check
```

No test runner is installed, so there are no test commands.

Run `next typegen` before `tsc`: route types such as `LayoutProps<"/">` are globals generated into `.next/types`, not imports.

## Architecture

The code is still the `create-next-app` scaffold: Next.js 16 App Router, React 19, TypeScript (strict), Tailwind CSS 4. All code is in `app/` and there is no domain logic yet. The `@/*` import alias resolves to the repository root.

### Rendering model

`next.config.ts` enables `cacheComponents` and `partialPrefetching`, which changes how data fetching must be written:

- Cache data or UI with the `"use cache"` directive, paired with `cacheLife`.
- Wrap uncached, request-time reads in `<Suspense>`. The fallback becomes part of the prerendered static shell.
- `<Link>` prefetches one shared App Shell per route. Content that depends on `params` or `searchParams` loads after navigation unless the link sets `prefetch={true}`.

Read `node_modules/next/dist/docs/app/getting-started/caching.md` before adding data fetching or new routes.

### Styling

Tailwind runs as a Turbopack loader (`@tailwindcss/turbopack`, configured under `turbopack.rules` in `next.config.ts`). There is no PostCSS or `tailwind.config` file.

Theme tokens live in `app/globals.css`: CSS variables on `:root`, exposed to Tailwind through `@theme inline`. Dark mode follows `prefers-color-scheme`. `app/layout.tsx` loads the Geist fonts as variables, but the `body` rule in `globals.css` still sets `Arial`, so Geist applies only where `font-sans` or `font-mono` is used.
