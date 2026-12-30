import { expect, it } from "vitest";
import { getSet } from "#lib/data/getSet.js";
import { renderAt } from "#lib/test/renderAt.js";
import { cube } from "#lib/test/sampleCube.js";
import PreviewList from "./PreviewList";

it("shows All followed by each set and marks only the current route", async () => {
	const view = await renderAt("/3x3", () => <PreviewList cube={cube} />);
	expect(view.elements('nav[aria-label="Sets"] a').map((link) => link.href)).toEqual([
		"/3x3",
		"/3x3/OLL",
		"/3x3/PLL",
	]);
	expect(view.elements('a[aria-current="page"]')).toMatchObject([{ href: "/3x3" }]);
	expect(view.elements("img")).toHaveLength(3);
});

it("uses the subset diagram and exact active link on a subset page", async () => {
	const { set } = getSet({ cubeId: "3x3", setId: "PLL" });
	const path = "/3x3/PLL/Edges-Only";
	const view = await renderAt(path, () => <PreviewList set={set} />);
	expect(view.elements('nav[aria-label="Subsets"] a[aria-current="page"]')).toMatchObject([
		{ href: path },
	]);
	expect(view.elements('a[aria-current="page"] .sticker')).toHaveLength(21);
	expect(view.elements('a[href="/3x3/PLL"] img')).toHaveLength(1);
});
