import { expect, it } from "vitest";
import { renderAt } from "#lib/test/renderAt.js";
import SubsetPage from "./SubsetPage";

it("narrows the cases while preserving links to sibling subsets", async () => {
	const view = await renderAt("/3x3/PLL/Edges-Only", () => <SubsetPage />);
	expect(view.text("h1")).toBe("Edges Only");
	expect(view.text("header p")).toBe("3x3 · PLL");
	expect(view.text("header li")).toBe("4 cases");
	expect(view.elements("article").map((item) => item.id)).toEqual(["Ua", "Ub", "H", "Z"]);
	expect(view.elements('nav a[href="/3x3/PLL/Corners-Only"]')).toHaveLength(1);
});
