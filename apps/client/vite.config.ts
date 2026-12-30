import { cloudflare } from "@cloudflare/vite-plugin";
import solid from "@solidjs/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/solid-start/plugin/vite";
import { defineConfig } from "vite";
import { catalogPlugin } from "./catalogPlugin.ts";

// Bundle shared helpers together so each small utility doesn't need its own request.
const sharedUtilities = {
	name: "shared",
	test: /\/src\/lib\/(data|training)\//,
	minShareCount: 2,
	includeDependenciesRecursively: false,
};

export default defineConfig({
	publicDir: "static",
	environments: {
		client: {
			build: { rolldownOptions: { output: { codeSplitting: { groups: [sharedUtilities] } } } },
		},
		// Discover Solid's web runtime before the first Worker request. A mid-render
		// dependency optimization would reload the server and lose the router context.
		ssr: { optimizeDeps: { include: ["@solidjs/web"] } },
	},
	plugins: [
		catalogPlugin(),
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
});
