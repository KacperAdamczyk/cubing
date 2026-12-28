import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4173";

export default defineConfig({
	testDir: "./e2e",
	testMatch: "**/*.e2e.ts",
	use: {
		baseURL,
		launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH },
	},
	webServer: {
		command: "bun run build && bun run preview --host 127.0.0.1 --port 4173 --strictPort",
		url: baseURL,
		reuseExistingServer: !process.env.CI,
	},
});
