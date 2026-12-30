import catalog from "virtual:catalog";
import { expect, it } from "vitest";
import { renderAt } from "#lib/test/renderAt.js";
import Home from "./Home";

it("offers the library for each cube and a shortcut to training", async () => {
	const view = await renderAt("/", () => <Home />);
	expect(view.elements("h1")).toHaveLength(catalog.length);
	for (const cube of catalog) {
		expect(view.text(`a[href="/${cube.id}"]`)).toBe("Browse algorithms");
	}
	expect(view.text('a[href="/train"]')).toContain("Start training");
});
