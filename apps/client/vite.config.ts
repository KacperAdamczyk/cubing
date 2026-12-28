import { execFileSync } from "node:child_process";
import { cloudflare } from "@cloudflare/vite-plugin";
import solid from "@solidjs/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/solid-start/plugin/vite";
import { defineConfig } from "vite";

export default defineConfig(({ isPreview }) => ({
	publicDir: "static",
	// Discover Solid's web runtime before the first Worker request. A mid-render
	// dependency optimization would reload the server and lose the router context.
	environments: { ssr: { optimizeDeps: { include: ["@solidjs/web"] } } },
	// Only the Vite config runs the Bun SQLite query. Both builds get plain data.
	define: isPreview
		? {}
		: { __CATALOG__: execFileSync("bun", ["src/lib/server/repository.ts"], { encoding: "utf8" }) },
	plugins: [
		cloudflare({ viteEnvironment: { name: "ssr" } }),
		tailwindcss(),
		tanstackStart({
			prerender: {
				enabled: true,
				autoSubfolderIndex: false,
				// Every catalog page is linked from the sidebar. The trainer needs live search params.
				filter: ({ path }) => !path.startsWith("/train") && !path.includes("#"),
			},
		}),
		solid({ ssr: true }),
	],
}));
