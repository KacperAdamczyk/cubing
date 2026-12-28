import solid from "@solidjs/vite-plugin";
import { defineConfig } from "vitest/config";
import { getCatalog } from "./src/lib/server/repository.ts";

export default defineConfig({
	plugins: [solid({ ssr: true })],
	ssr: { noExternal: ["@tanstack/solid-router"] },
	define: { __CATALOG__: JSON.stringify(getCatalog()) },
	test: {
		expect: { requireAssertions: true },
		include: ["src/**/*.test.ts"],
	},
});
