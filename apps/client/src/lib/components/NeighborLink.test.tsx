import { expect, it } from "vitest";
import { renderAt } from "#lib/test/renderAt.js";
import { casesById } from "#lib/training/caseIndex.js";
import NeighborLink from "./NeighborLink";

it.each([
	{ next: false, id: "Ua", label: "Previous", icon: "arrow-left" },
	{ next: true, id: "H", label: "Next", icon: "arrow-right" },
])("links to $label $id within the current subset", async ({ next, id, label, icon }) => {
	const item = casesById.get(id)!.case;
	const view = await renderAt("/3x3/PLL/Edges-Only/Ub", () => (
		<NeighborLink item={item} next={next} />
	));
	expect(view.elements("a")[0].href).toBe(`/3x3/PLL/Edges-Only/${id}`);
	expect(view.text("p")).toBe(`${label} ${item.name}`);
	expect(view.elements("use")[0].href).toContain(`#${icon}`);
	expect(view.elements(".sticker")).toHaveLength(item.diagram.top.length);
});
