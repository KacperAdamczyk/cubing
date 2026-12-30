import { expect, it } from "vitest";
import { cubes } from "#lib/assets/cubes.js";
import { renderAt } from "#lib/test/renderAt.js";
import { pll } from "#lib/test/sampleCube.js";
import SetCard from "./SetCard";

it("links the set to its cube and shows its label, count and illustration", async () => {
	const view = await renderAt("/", () => <SetCard set={pll} />);
	expect(view.elements("a")).toMatchObject([{ href: "/3x3/PLL", "data-type": "PLL" }]);
	expect(view.text("h3")).toBe("Permutation");
	expect(view.text(".badge")).toBe("3 cases");
	expect(view.text("p")).toBe("Permutation of the Last Layer");
	expect(view.elements("img")).toMatchObject([{ src: cubes.PLL, alt: "" }]);
});
