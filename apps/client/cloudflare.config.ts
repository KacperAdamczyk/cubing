import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "cubing",
		entrypoint: "@tanstack/solid-start/server-entry",
		compatibilityDate: "2026-12-17",
		compatibilityFlags: ["nodejs_compat"],
		assets: { htmlHandling: "drop-trailing-slash" },
		domains: ["cubing.admck.com"],
		workersDev: false,
		observability: { enabled: true },
	},
});
