import { expect, it } from "vitest";
import { cube, edges, pll } from "#lib/test/sampleCube.js";
import { getPreviews } from "./getPreviews.js";

it("starts with all cases and links each set to its own route", () => {
	const items = getPreviews({ cube });
	expect(items.map(({ name, size }) => [name, size])).toEqual([
		["All", 4],
		["Orientation", 1],
		["Permutation", 3],
	]);
	expect(items[0].link).toEqual({ to: "/$cubeId", params: { cubeId: "3x3" } });
	expect(items[1].link).toEqual({ to: "/$cubeId/$setId", params: { cubeId: "3x3", setId: "OLL" } });
	expect(items.every((item) => item.diagram === null)).toBe(true);
});

it("uses the subset's diagram, size and full route under a set", () => {
	const [all, first, second] = getPreviews({ set: pll });
	expect(all).toMatchObject({ name: "All", size: 3, viewType: "PLL", diagram: null });
	expect(first).toMatchObject({
		link: {
			to: "/$cubeId/$setId/$subsetId",
			params: { cubeId: "3x3", setId: "PLL", subsetId: "edges" },
		},
		name: "Edges",
		size: 2,
	});
	expect(first.diagram).toBe(edges.preview);
	expect(second.diagram).toBeNull();
});
