import { expect, it } from "vitest";
import { render } from "#lib/test/render.js";
import { renderAt } from "#lib/test/renderAt.js";
import { cube, pll } from "#lib/test/sampleCube.js";
import CasesList from "./CasesList";

it("groups cases by subset with links and set labels across multiple sets", async () => {
	const view = await renderAt("/3x3", () => <CasesList sets={cube.sets} />);
	expect(view.elements("header a").map((link) => link.href)).toEqual([
		"/3x3/OLL/oriented",
		"/3x3/PLL/edges",
		"/3x3/PLL/corners",
	]);
	expect(view.text("header .badge")).toBe("Orientation Permutation Permutation");
	expect(view.elements("article").map((item) => item.id)).toEqual(["Cross", "Ub", "Ua", "Aa"]);
});

it("links directly to each case when viewing a single subset", async () => {
	const view = await renderAt("/3x3/PLL", () => <CasesList sets={[pll]} subsetId="edges" />);
	expect(view.elements("header")).toHaveLength(0);
	expect(view.elements("article h2 a").map((link) => link.href)).toEqual([
		"/3x3/PLL/edges/Ub",
		"/3x3/PLL/edges/Ua",
	]);
});

it("explains an empty selection", () => {
	const view = render(() => <CasesList sets={[]} />);
	expect(view.text("section")).toContain("No cases found.");
	expect(view.elements("article")).toHaveLength(0);
});
