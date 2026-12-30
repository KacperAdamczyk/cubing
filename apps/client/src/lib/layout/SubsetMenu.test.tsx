import { expect, it } from "vitest";
import { renderAt } from "#lib/test/renderAt.js";
import { edges, pll } from "#lib/test/sampleCube.js";
import SubsetMenu from "./SubsetMenu";

it("opens a matching subset and builds full case links while searching", async () => {
	const view = await renderAt("/", () => <SubsetMenu cubeId="3x3" subset={edges} searching />);
	expect(view.text("summary")).toBe("Edges cases");
	expect(view.elements("details[open] a").map((link) => link.href)).toEqual([
		"/3x3/PLL/edges/Ub",
		"/3x3/PLL/edges/Ua",
	]);
});

it("opens a single-case subset even without search", async () => {
	const view = await renderAt("/", () => (
		<SubsetMenu cubeId="3x3" subset={pll.subsets[1]} searching={false} />
	));
	expect(view.text("details[open] a")).toBe("Aa");
});

it("opens the active subset and leaves unrelated groups collapsed", async () => {
	const view = await renderAt("/3x3/PLL/Edges-Only/Ua");
	expect(view.text('aside details[open] a[aria-current="page"]')).toBe("Ua");
	expect(view.text("aside details[open] summary")).not.toContain("Corners Only cases");
});
