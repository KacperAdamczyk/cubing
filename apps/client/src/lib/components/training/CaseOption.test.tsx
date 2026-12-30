import { expect, it, vi } from "vitest";
import { render } from "#lib/test/render.js";
import { casesById } from "#lib/training/caseIndex.js";
import CaseOption from "./CaseOption";

const item = casesById.get("Ua")!.case;

it("labels the checkbox with the case name and shows its diagram", () => {
	const view = render(() => (
		<CaseOption item={item} selected={new Set(["Ub"])} onToggle={vi.fn()} />
	));
	expect(view.text("label")).toBe("Ua");
	expect(view.elements('label input[type="checkbox"]')).toHaveLength(1);
	expect(view.elements("input[checked]")).toHaveLength(0);
	expect(view.elements('[aria-hidden="true"] .sticker')).toHaveLength(item.diagram.top.length);
});

it("checks the option when the case is selected", () => {
	const view = render(() => (
		<CaseOption item={item} selected={new Set(["Ua"])} onToggle={vi.fn()} />
	));
	expect(view.elements("input[checked]")).toHaveLength(1);
});
