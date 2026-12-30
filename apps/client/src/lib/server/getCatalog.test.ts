import catalog from "virtual:catalog";
import { expect, it } from "vitest";
import { cubeEntries } from "#lib/data/cubeEntries.js";
import { getCatalog } from "./getCatalog.js";

it("matches the complete SQLite tree with algorithms and setup moves", () => {
	expect(catalog).toEqual(getCatalog());
	const cases = catalog.flatMap(cubeEntries);
	expect(cases).toHaveLength(29);
	expect(cases.every((entry) => entry.case.algorithms.length && entry.case.setup)).toBe(true);
});
