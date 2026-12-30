# AGENTS.md

This file provides guidance to coding agents working in this repository.

## Development commands

This Bun workspaces monorepo uses Turborepo. The TanStack Start and SolidJS application
lives in `apps/client`. Use Node.js 26 from `.nvmrc` and the Bun version in `package.json`.

Run these from the root.

- `bun install --frozen-lockfile` installs the workspace dependencies.
- `bun run dev` builds the cube engine, starts the client and watches the engine for changes.
- `bun run lint` and `bun run format` run Biome. The root `biome.json` covers the whole repo.
- `bun run typecheck`, `bun run test` and `bun run build` run workspace tasks in dependency order.

After building the cube engine, the following commands work from `apps/client`.

- `bun run dev` starts Vite through [Portless](https://github.com/vercel-labs/portless) at
  `https://cubing.localhost` (port `1355` when unprivileged). Reuse the server in a worktree
  to avoid route conflicts. Git worktrees get their own `<branch>.cubing.localhost` route.
  The harness sets `PORTLESS_APP_PORT` from `$PORT` in `.claude/launch.json` for direct
  previews on `http://localhost:<port>`.
- `bun run check` runs `tsc --noEmit`.
- `bun run build` writes static pages, assets and the Worker to `.cloudflare/output`.
- `bun run preview` serves the built Worker and assets through the Cloudflare Vite plugin.
- `bun run deploy --dry-run` verifies the prebuilt package with the Cloudflare CLI.
  `bun run deploy` publishes it to Cloudflare Workers.

## Architecture

- **`packages/cube`** contains the framework-independent cube engine. See
  `packages/cube/src/internals.md` for moves, immutable cube transformations,
  `algorithmToFaces`, `getAdjacentPieces` and `isCubeSolved`.
- **`packages/db`** holds the Drizzle schema, migrations and committed `db.sqlite`.
  Bun loads the private workspace directly from `index.ts`. Edit data through SQL or
  Drizzle Studio and commit the database. Restart the dev server or run the root build
  to refresh the catalog.
- **`apps/client/catalogPlugin.ts`** runs `src/lib/server/repository.ts` with Bun for Vite
  and Vitest. `readCatalog.ts` reads the full tree with one Drizzle query. `getCatalog.ts`
  prepares the `virtual:catalog` snapshot with diagrams and algorithm verdicts.
  Keep runtime database imports out of browser and Worker modules.
- **`src/lib/data`** derives the catalog types from `getCatalog`. Its helpers resolve IDs
  within their parents and supply navigation, search results and counts.
  The set defines `viewType` (F2L, OLL or PLL). Each case's `defaultAlgorithmId` selects
  its main algorithm.
- **`src/router.tsx` and `src/routes`** define TanStack Router navigation. Route files
  connect loaders and metadata to components in `src/lib/pages`. The root route
  uses `src/lib/layout/Document.tsx` and `src/lib/layout/AppLayout.tsx` for the
  document and daisyUI drawer. Catalog pages from `/` down to
  `/$cubeId/$setId/$subsetId/$caseId` are prerendered by crawling links. TanStack
  generates `src/routeTree.gen.ts` on dev or build. Commit it with route changes and
  leave the generated code to the plugin.
- **`src/lib/components` and `src/lib/layout`** contain Solid 2 components styled with
  Tailwind CSS 4 and daisyUI 5. Cube diagrams live in `components/cube`. Use reactive
  props, signals, memos, `<Show>` and `<For>`. Use `onSettled` for client setup and
  `createEffect(compute, apply)` for side effects. Use typed `Link` destinations and params
  for internal navigation. The client declares `#lib/*` subpath imports in `package.json`.
- **`src/lib/training`** validates and formats trainer URLs. Both `/train`
  and `/train/session` render dynamically on the Worker. Keep selection and position in
  the search parameters, e.g. `/train/session?cases=Ua,Ub&step=2`. Selection edits
  and step changes replace the current history entry. The current card owns reveal state.

## Testing

- The cube engine and client use Vitest under Bun. Keep each utility in its own
  `name.ts` beside `name.test.ts`. Import utilities directly and assertions from
  `vitest`. Run `bun run test` at the root for both suites or inside either workspace
  for that suite. Run `bun run typecheck` at the root to check `expectTypeOf` assertions.
- Keep each Solid component in `Name.tsx` beside `Name.test.tsx`. Use `render` from
  `src/lib/test/render.ts` for server-rendered markup and `renderAt` from
  `src/lib/test/renderAt.tsx` for routes and links. Cover browser interactions in Playwright.
- For watch mode, run `bun run test:watch` in `packages/cube` or `bun run test:unit`
  in `apps/client`.
- Playwright tests live in `apps/client/e2e`. Run `bunx playwright install chromium`
  once, then `bun run test:e2e` in `apps/client` for production browser and SSR tests.

## Deployment

The Worker `cubing` serves https://cubing.admck.com. Configuration lives in
`apps/client/cloudflare.config.ts`. Keep `dist` for the cube engine and
`.cloudflare/output` for the client in Turbo's build outputs so `cf deploy --prebuilt`
can use cached builds.
`.github/workflows/deploy.yml` builds and deploys on pushes to `main` using the
GitHub `production` environment, `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
