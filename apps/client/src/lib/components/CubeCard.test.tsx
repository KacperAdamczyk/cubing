import { expect, it } from "vitest";
import { renderAt } from "#lib/test/renderAt.js";
import { cube } from "#lib/test/sampleCube.js";
import CubeCard from "./CubeCard";

it("summarizes the cube and links to the full library", async () => {
	const view = await renderAt("/", () => <CubeCard cube={cube} />);
	expect(view.text("h1")).toBe("Algorithm library");
	expect(view.text("ul li")).toBe("2 sets 4 cases 3 algorithms");
	expect(view.text('a[href="/3x3"]')).toBe("Browse algorithms");
});

it("shows the cube illustration and the sets in catalog order", async () => {
	const view = await renderAt("/", () => <CubeCard cube={cube} />);
	expect(view.elements('img[fetchpriority="high"]')).toHaveLength(1);
	expect(view.text("h3")).toBe("Orientation Permutation");
	expect(view.elements("a[data-type]").map((link) => link.href)).toEqual(["/3x3/OLL", "/3x3/PLL"]);
});
