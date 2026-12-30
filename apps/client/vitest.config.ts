import solid from "@solidjs/vite-plugin";
import { defineConfig } from "vitest/config";
import { catalogPlugin } from "./catalogPlugin.ts";

export default defineConfig({
	plugins: [catalogPlugin(), solid({ ssr: true })],
	ssr: { noExternal: ["@tanstack/solid-router"] },
	test: {
		expect: { requireAssertions: true },
		include: ["src/**/*.test.ts"],
	},
});
