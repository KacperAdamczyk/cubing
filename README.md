# cubing

Browse F2L, OLL and PLL algorithms, inspect each case on a cube diagram and drill a
selection of cases in the trainer. The app runs at [cubing.admck.com](https://cubing.admck.com).

## Getting started

Install [Bun](https://bun.sh) (the version in `package.json`) and Node.js 22.19 or newer.
Bun manages the workspaces and reads SQLite. Vite and Wrangler run on Node.js.

```sh
bun install --frozen-lockfile
bun run dev
```

Run these commands from the repository root so [Turborepo](https://turborepo.com) builds
the workspace packages first. [Portless](https://github.com/vercel-labs/portless) serves
the app at `https://cubing.localhost` (port `1355` when unprivileged). Git worktrees get
their own `<branch>.cubing.localhost` route.

## Repository layout

- [`apps/client`](./apps/client) is a TanStack Start app with SolidJS, TanStack Router,
  TypeScript, Tailwind CSS 4 and daisyUI 5. The build prerenders the catalog. Cloudflare
  Workers renders `/train` and `/train/session` from the selection and step in the URL.
- [`packages/cube`](./packages/cube) simulates moves, draws face grids and checks
  algorithms. See [the cube engine guide](./packages/cube/src/internals.md).
- [`packages/db`](./packages/db) contains the Drizzle schema, migrations and committed
  `db.sqlite`. Vite calls Bun to read the public catalog when development starts or a
  build runs. The browser and Worker use the same snapshot.

See [the client guide](./apps/client/README.md) for routes, tests and build outputs.

## Commands

Run these from the repository root.

| Command | Purpose |
| --- | --- |
| `bun run dev` | Start the client and watch the workspace packages |
| `bun run build` | Build the workspace packages, static pages and Worker |
| `bun run preview` | Preview the production build locally |
| `bun run test` | Run the cube engine tests and client unit tests |
| `bun run typecheck` | Build workspace declarations and run TypeScript checks |
| `bun run lint` | Check formatting, imports and lint rules with Biome |
| `bun run format` | Format, sort imports and apply safe fixes with Biome |

Pull requests run the tests, lint, type checks and build in
[`pr.yml`](./.github/workflows/pr.yml). Run the browser tests separately from `apps/client`.

## Editing algorithm data

Edit `packages/db/db.sqlite` with SQL or Drizzle Studio (`bun run --filter db drizzle:studio`).
Commit the updated database. Restart the dev server to refresh its snapshot, or run
`bun run build` from the root to rebuild the app.

## Deployment

Pushes to `main` trigger [the production workflow](./.github/workflows/deploy.yml).
It builds the app and runs Wrangler with `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`
from the GitHub `production` environment. Worker settings live in
[`apps/client/wrangler.jsonc`](./apps/client/wrangler.jsonc).

For a manual deployment, run `bun run build` from the root and `bun run deploy` in
`apps/client`. To inspect the package locally without publishing it, use
`bun run deploy --dry-run` after building.
