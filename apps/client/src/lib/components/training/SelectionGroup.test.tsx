import { expect, it, vi } from "vitest";
import { render } from "#lib/test/render.js";
import SelectionGroup from "./SelectionGroup";

it.each([
	{ selected: [], count: "0 / 2", checked: false },
	{ selected: ["Ua", "other"], count: "1 / 2", checked: false },
	{ selected: ["Ub", "Ua"], count: "2 / 2", checked: true },
])("shows $count and checks only a fully selected group", ({ selected, count, checked }) => {
	const view = render(() => (
		<SelectionGroup
			name="Edges"
			ids={["Ua", "Ub"]}
			selected={new Set(selected)}
			onToggle={vi.fn()}
			subset
		>
			<li>Nested case</li>
		</SelectionGroup>
	));
	expect(view.elements('input[aria-label="Select all Edges"]')).toHaveLength(1);
	expect(view.elements("input[checked]")).toHaveLength(checked ? 1 : 0);
	expect(view.text("summary")).toContain(count);
	expect(view.text("details[open] ul")).toBe("Nested case");
});
