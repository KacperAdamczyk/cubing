import { execFileSync } from "node:child_process";
import { globSync } from "node:fs";
import { resolve } from "node:path";
import { normalizePath, type Plugin } from "vite";

/** One SQLite snapshot for the browser, Worker and prerenderer. */
export function catalogPlugin(): Plugin {
	const moduleId = "\0virtual:catalog";
	// Bun reads these files outside Vite's normal module graph.
	const inputs = globSync(["src/lib/{cube,server}/*.ts", "../../packages/cube/dist/**/*.js"], {
		exclude: ["**/*.test.ts"],
	}).map((file) => normalizePath(resolve(file)));
	let snapshot: string | undefined;
	return {
		name: "catalog",
		resolveId(id) {
			if (id === "virtual:catalog") return moduleId;
		},
		load(id) {
			if (id !== moduleId) return;
			for (const file of inputs) this.addWatchFile(file);
			snapshot ??= execFileSync("bun", ["src/lib/server/repository.ts"], { encoding: "utf8" });
			return `export default ${snapshot};`;
		},
		watchChange(id) {
			if (inputs.includes(id)) snapshot = undefined;
		},
	};
}
