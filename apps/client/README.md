# Cubing client

This workspace uses [TanStack Start for Solid](https://tanstack.com/start/latest/docs/framework/solid/overview)
with TanStack Router, SolidJS 2, Tailwind CSS and daisyUI. Start and Router use
matching 2.0 release candidates for Solid 2 support. Follow the
[repository setup](../../README.md#getting-started) before running client commands.

## Routes and data

- `src/router.tsx` creates a router for each request. TanStack generates
  `src/routeTree.gen.ts` from `src/routes` during development and builds. Commit route
  changes with their generated tree so type checking works on a fresh checkout.
- `src/routes/__root.tsx` provides the document, theme, drawer and breadcrumbs.
  The catalog starts at `/` and adds a path segment for each cube, set, subset and case.
- `vite.config.ts` runs `src/lib/server/repository.ts` with Bun. The Vite define
  `__CATALOG__` supplies the resulting public data to both builds. Catalog loaders
  validate the full path, return a 404 for an unknown combination and pass only the
  page title to the router. Components read the snapshot using the route parameters
  so the prerendered HTML doesn't repeat the case data in the hydration script.
- The trainer reads the selection and step from the URL. For example,
  `/train?cases=Ua,Ub` selects two cases and `/train/session?cases=Ua,Ub&step=2`
  starts on the second one. Both routes render on the Worker for direct visits.

## Development and testing

Once the cube engine has been built, run these commands from `apps/client`.

| Command | Purpose |
| --- | --- |
| `bun run dev` | Start Vite through Portless |
| `bun run check` | Type check the app, tests and config |
| `bun run test` | Run Vitest with Bun and the committed database |
| `bun run test:unit` | Watch unit tests |
| `bun run test:e2e` | Build and preview the app, then run Playwright in Chromium |
| `bun run build` | Build the static catalog and Cloudflare Worker |
| `bun run preview` | Serve the built app locally with the Cloudflare Vite plugin |

Install Chromium once with `bunx playwright install chromium` or set
`PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to an existing Chromium executable.
Playwright reuses an existing local preview on port 4173 outside CI.
To test a completed root build without rebuilding, run `PLAYWRIGHT_PREBUILT=1 bun run test:e2e`.
PR checks use this mode and always start a fresh preview.

## Production build

TanStack Start crawls catalog links to prerender static HTML. The Cloudflare Vite
plugin reads `cloudflare.config.ts` and writes the HTML, client assets, Worker and
deployment configuration to `.cloudflare/output`. Run `bun run preview` after building
to test the package locally. The deploy script runs `cf deploy --prebuilt` so it uses
the same build. Use `bun run deploy --dry-run` to verify it without publishing.
