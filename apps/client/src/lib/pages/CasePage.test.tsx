import { expect, it } from "vitest";
import { renderAt } from "#lib/test/renderAt.js";
import CasePage from "./CasePage";

const subset = "/3x3/PLL/Edges-Only";

it("shows the current position and both adjacent cases", async () => {
	const view = await renderAt(`${subset}/Ub`, () => <CasePage />);
	expect(view.text("h1")).toBe("Ub");
	expect(view.text(".divider")).toBe("Case 2 of 4 in Edges Only");
	expect(view.elements("nav a").map((link) => link.href)).toEqual([`${subset}/Ua`, `${subset}/H`]);
});

it.each([
	{ id: "Ua", label: "Next" },
	{ id: "Z", label: "Previous" },
])("shows only $label at the $id boundary", async ({ id, label }) => {
	const view = await renderAt(`${subset}/${id}`, () => <CasePage />);
	expect(view.elements("nav a")).toHaveLength(1);
	expect(view.text("nav .eyebrow")).toBe(label);
});
