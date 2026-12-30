import { expect, it } from "vitest";
import { render } from "#lib/test/render.js";
import { casesById } from "#lib/training/caseIndex.js";
import TrainingCard from "./TrainingCard";

const entry = casesById.get("Ua")!;

it("shows the set, subset, position, diagram and setup", () => {
	const view = render(() => <TrainingCard entry={entry} index={1} total={3} />);
	expect(view.elements('article[data-type="PLL"]')).toHaveLength(1);
	expect(view.text("header")).toContain("Edges Only");
	expect(view.text("header")).toContain("Case 2 of 3");
	expect(view.elements(".sticker")).toHaveLength(entry.case.diagram.top.length);
	expect(view.text(".font-mono")).toBe(entry.case.setup);
});

it("keeps the name and solution hidden until reveal", () => {
	const view = render(() => <TrainingCard entry={entry} index={0} total={1} />);
	expect(view.text("button")).toBe("Reveal solution");
	expect(view.elements("h2")).toHaveLength(0);
	expect(view.text("article")).not.toContain(entry.case.algorithms[0].rotations);
	expect(view.elements('[aria-live="polite"]')).toHaveLength(0);
});
