import { getCatalog } from "./getCatalog.js";

// Vite runs in Node for the Cloudflare plugin. Only this build step needs Bun.
if (import.meta.main) {
	console.log(JSON.stringify(getCatalog()));
}
