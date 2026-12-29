import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4173";

const preview = "vite preview --host 127.0.0.1 --port 4173 --strictPort";

export default defineConfig({
	testDir: "./e2e",
	testMatch: "**/*.e2e.ts",
	use: {
		baseURL,
		launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH },
	},
	webServer: {
		command: process.env.PLAYWRIGHT_PREBUILT === "1" ? preview : `bun run build && ${preview}`,
		url: baseURL,
		reuseExistingServer: !process.env.CI,
		// Let Vite release its preview lock so consecutive test runs can start.
		gracefulShutdown: { signal: "SIGINT", timeout: 5000 },
	},
});
