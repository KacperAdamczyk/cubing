import { expect, it } from "vitest";
import { cubeEntries } from "#lib/data/cubeEntries.js";
import { getCube } from "#lib/data/getCube.js";
import { renderAt } from "#lib/test/renderAt.js";
import CubePage from "./CubePage";

it("uses the current cube for the heading, set navigation and case list", async () => {
	const cube = getCube({ cubeId: "3x3" });
	const entries = cubeEntries(cube);
	const view = await renderAt("/3x3", () => <CubePage />);
	expect(view.text("h1")).toBe("3×3 Cube");
	expect(view.text("header ul li")).toBe(`${entries.length} cases ${cube.sets.length} sets`);
	expect(view.elements('nav[aria-label="Sets"] a[data-type]')).toHaveLength(cube.sets.length + 1);
	expect(view.elements("article").map((item) => item.id)).toEqual(
		entries.map((entry) => entry.case.id),
	);
});
