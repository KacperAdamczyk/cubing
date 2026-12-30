import { expect, it } from "vitest";
import { renderAt } from "#lib/test/renderAt.js";
import { pll } from "#lib/test/sampleCube.js";
import SetMenu from "./SetMenu";

it("links to the set with its total case count and nested subsets", async () => {
	const view = await renderAt("/3x3/PLL", () => <SetMenu set={pll} searching />);
	expect(view.elements('li[data-type="PLL"] > a')).toMatchObject([
		{ href: "/3x3/PLL", "aria-current": "page" },
	]);
	expect(view.text("a .badge")).toBe("3");
	expect(view.elements("li > ul > li > a").map((link) => link.href)).toEqual([
		"/3x3/PLL/edges",
		"/3x3/PLL/corners",
	]);
	expect(view.elements("details[open]")).toHaveLength(2);
});
