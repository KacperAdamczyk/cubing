# Cubing client

This workspace uses [TanStack Start for Solid](https://tanstack.com/start/latest/docs/framework/solid/overview)
with TanStack Router, SolidJS 2, Tailwind CSS and daisyUI. Start and Router use
matching 2.0 release candidates for Solid 2 support. Follow the
[repository setup](../../README.md#getting-started) before running client commands.

## Routes and data

- `src/router.tsx` creates a router for each request. TanStack generates
  `src/routeTree.gen.ts` from `src/routes` during development and builds. Commit route
  changes with their generated tree so type checking works on a fresh checkout.
- Route files connect loaders, search parameters and metadata to components in
  `src/lib/pages`. The root route uses `Document` and `AppLayout` in `src/lib/layout`
  for the document, theme, drawer and breadcrumbs.
  The catalog starts at `/` and adds a path segment for each cube, set, subset and case.
- Vite and Vitest share `catalogPlugin.ts`. It runs `src/lib/server/repository.ts`
  with Bun to read SQLite once, put each case's default algorithm first, check
  solutions and compute diagram stickers. The `virtual:catalog` module supplies
  the same snapshot to the browser and Worker. Neither needs SQLite or the cube
  engine at runtime. During development, edits to the compiled engine or the
  catalog helpers refresh the snapshot. Restart Vite after editing SQLite.
- Catalog loaders validate the full path, return a 404 for an unknown combination
  and pass only the page title to the router. Components read the snapshot using
  the route parameters so the hydration script doesn't repeat the case data.
  Sidebar search matches names and IDs, so `OLL 21` and `Cross` find the same case.
- The trainer reads the selection and step from the URL. For example,
  `/train?cases=Ua,Ub` selects two cases and `/train/session?cases=Ua,Ub&step=2`
  starts on the second one. The picker uses catalog order. Shared sessions keep the
  URL order and ignore duplicate or unknown cases. Both routes render on the Worker
  for direct visits.

## Assets

`src/lib/assets/favicon.svg` is the logo in the browser tab, sidebar and mobile
header. With yellow on top and green in front, the right face is orange. After
editing the SVG, regenerate the home-screen icon from `apps/client` with Inkscape.

```sh
inkscape src/lib/assets/favicon.svg --export-area=-7:-7:71:71 --export-width=180 \
  --export-background='#13141d' --export-background-opacity=1 \
  --export-filename=static/apple-touch-icon.png
```

`src/lib/assets/icons.svg` holds the Lucide symbols used by the app and their
license notices. To add an icon, add its 24×24 symbol and include its ID in
`IconName` in `src/lib/components/Icon.tsx`. Use the shared `Icon` component for
decorative icons and label the containing control when it has no visible text.
`src/layout.css` uses the Latin variable fonts from Fontsource.

## Development and testing

Utilities and components live in `src/lib` by feature. Import each directly from
its file. Place utility tests in `name.test.ts` and component tests in
`Name.test.tsx` beside their source. To run one suite from `apps/client`, use
`bun run test src/lib/training/parseStep.test.ts` or
`bun run test src/lib/components/CaseView.test.tsx`.

Component tests use Solid's server renderer and Bun's HTMLRewriter. Use
`render(() => <Component />)` for a standalone component. Use
`renderAt(url, () => <Component />)` for links or route data and `renderAt(url)`
for the full page with its layout. Playwright checks interactions after hydration.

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
