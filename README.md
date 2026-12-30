# cubing

Browse F2L, OLL and PLL algorithms, inspect each case on a cube diagram and drill a
selection of cases in the trainer. The app runs at [cubing.admck.com](https://cubing.admck.com).

## Getting started

Use Node.js 26 and [Bun](https://bun.sh) 1.5. Run `nvm install` to select the Node
version in `.nvmrc`. CI reads the same file and uses the Bun version pinned in
`package.json`. Bun manages the workspaces and reads SQLite. Vite and the
Cloudflare CLI (`cf`) run on Node.js.

```sh
bun install --frozen-lockfile
bun run dev
```

Run these commands from the repository root so [Turborepo](https://turborepo.com) builds
the cube engine first. [Portless](https://github.com/vercel-labs/portless) serves
the app at `https://cubing.localhost` (port `1355` when unprivileged). Git worktrees get
their own `<branch>.cubing.localhost` route.

## Repository layout

- [`apps/client`](./apps/client) uses SolidJS 2 with the TanStack Start and Router 2
  release candidates, TypeScript, Tailwind CSS 4 and daisyUI 5. The build prerenders
  the catalog. A Cloudflare Worker renders `/train` and `/train/session` from the
  selection and step in the URL.
- [`packages/cube`](./packages/cube) simulates moves, draws face grids and checks
  F2L, OLL and PLL solutions without runtime dependencies. See
  [the cube engine guide](./packages/cube/src/internals.md) for notation and API examples.
- [`packages/db`](./packages/db) contains the Drizzle schema, migrations and committed
  `db.sqlite`. Bun loads this private workspace directly from TypeScript when Vite starts
  or builds the app. The browser and Worker use the same public catalog snapshot.

See [the client guide](./apps/client/README.md) for routes, tests and build outputs.

## Commands

Run these from the repository root.

| Command | Purpose |
| --- | --- |
| `bun run dev` | Start the client and watch the cube engine |
| `bun run build` | Build the cube engine, static pages and Worker |
| `bun run preview` | Preview the production build locally |
| `bun run test` | Run the cube engine and client unit tests with Vitest |
| `bun run typecheck` | Build the cube engine declarations and check TypeScript, including Vitest type assertions |
| `bun run lint` | Check formatting, imports and lint rules with Biome |
| `bun run format` | Format, sort imports and apply safe fixes with Biome |

[PR checks](./.github/workflows/pr.yml) run unit tests, lint, type checks and a production
build. The Cloudflare CLI verifies the package with a dry run, then Playwright tests the
same build in Chromium. These checks require no Cloudflare credentials.

## Editing algorithm data

Edit `packages/db/db.sqlite` with SQL or Drizzle Studio (`bun run --filter db drizzle:studio`).
Commit the updated database. Restart the dev server to refresh its snapshot, or run
`bun run build` from the root to rebuild the app.

## Deployment

Pushes to `main` trigger [the production workflow](./.github/workflows/deploy.yml).
It builds the app and runs `cf deploy --prebuilt` with `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`
from the GitHub `production` environment. Worker settings live in
[`apps/client/cloudflare.config.ts`](./apps/client/cloudflare.config.ts).

For a manual deployment, run `bun run build` from the root and `bun run deploy` in
`apps/client`. To inspect the package locally without publishing it, use
`bun run deploy --dry-run` after building.
