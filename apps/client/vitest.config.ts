import solid from "@solidjs/vite-plugin";
import { defineConfig } from "vitest/config";
import { catalogPlugin } from "./catalogPlugin.ts";

export default defineConfig({
	plugins: [catalogPlugin(), solid({ ssr: true })],
	ssr: { noExternal: ["@tanstack/solid-router"] },
	test: {
		// Solid selects its server renderer only when the environment is explicit.
		environment: "node",
		expect: { requireAssertions: true },
		include: ["src/**/*.test.{ts,tsx}"],
	},
});
