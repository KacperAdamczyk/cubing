import { expect, it, vi } from "vitest";
import { render } from "#lib/test/render.js";
import { caseIds } from "#lib/training/caseIndex.js";
import SelectionTree from "./SelectionTree";

it("offers every case once and groups the controls by cube and set", () => {
	const view = render(() => <SelectionTree selected={new Set()} onToggle={vi.fn()} />);
	expect(view.elements("label input")).toHaveLength(caseIds.length);
	expect(view.elements('input[aria-label="Select all 3x3"]')).toHaveLength(1);
	expect(
		view.elements('li[data-type="PLL"] input[aria-label="Select all Edges Only"]'),
	).toHaveLength(1);
	expect(view.elements("input[checked]")).toHaveLength(0);
});

it("selects just the cases and fully covered groups", () => {
	const selected = new Set(["Ua", "Ub", "H", "Z", "Aa"]);
	const view = render(() => <SelectionTree selected={selected} onToggle={vi.fn()} />);
	expect(view.elements("label input[checked]")).toHaveLength(5);
	expect(view.elements("input[aria-label][checked]")).toMatchObject([
		{ "aria-label": "Select all Edges Only" },
	]);
});
