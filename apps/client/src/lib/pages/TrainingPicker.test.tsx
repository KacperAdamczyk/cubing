import { expect, it } from "vitest";
import { renderAt } from "#lib/test/renderAt.js";
import { caseIds } from "#lib/training/caseIndex.js";
import TrainingPicker from "./TrainingPicker";

it("disables clearing and starting when no valid cases are selected", async () => {
	const view = await renderAt("/train?cases=unknown", () => <TrainingPicker />);
	expect(view.text("button[disabled]")).toBe("Clear");
	expect(view.text('[aria-live="polite"]')).toBe("Nothing selected yet");
	expect(view.text('[aria-disabled="true"]')).toBe("Start training");
	expect(view.elements("a")).toHaveLength(0);
});

it("starts a session in catalog order after dropping duplicates and stale IDs", async () => {
	const view = await renderAt("/train?cases=Aa,missing,Ub,Ua,Ub", () => <TrainingPicker />);
	expect(view.text('[aria-live="polite"]')).toBe("3 cases selected");
	expect(view.elements("label input[checked]")).toHaveLength(3);
	expect(view.elements("a")).toMatchObject([{ href: "/train/session?cases=Ua,Ub,Aa" }]);
});

it("disables select all when the entire catalog is selected", async () => {
	const view = await renderAt(`/train?cases=${caseIds.join(",")}`, () => <TrainingPicker />);
	expect(view.text("button[disabled]")).toBe("Select all");
});
