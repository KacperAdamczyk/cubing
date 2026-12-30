import { expect, it } from "vitest";
import { renderAt } from "#lib/test/renderAt.js";
import TrainingSession from "./TrainingSession";

it("offers the picker if a shared link has no remaining cases", async () => {
	const view = await renderAt("/train/session?cases=unknown", () => <TrainingSession />);
	expect(view.text("a")).toContain("Pick cases");
	expect(view.elements("article")).toHaveLength(0);
	expect(view.elements("progress")).toHaveLength(0);
});

it("keeps the supplied order and disables Previous on the first step", async () => {
	const view = await renderAt("/train/session?cases=Aa,Ua,Ub", () => <TrainingSession />);
	expect(view.text("article header")).toContain("Corners Only");
	expect(view.text('nav [aria-disabled="true"]')).toBe("Previous");
	expect(view.elements("nav a")).toMatchObject([
		{ href: "/train/session?cases=Aa,Ua,Ub&amp;step=2" },
	]);
	expect(view.elements("progress")).toMatchObject([{ value: "1", max: "3" }]);
});

it("clamps the last step and links Finish back to the same selection", async () => {
	const view = await renderAt("/train/session?cases=Aa,Ua&step=99", () => <TrainingSession />);
	expect(view.text("article header")).toContain("Edges Only");
	expect(view.elements("progress")).toMatchObject([{ value: "2", max: "2" }]);
	expect(view.text('nav a[href="/train/session?cases=Aa,Ua"]')).toBe("Previous");
	expect(view.text('nav a[href="/train?cases=Aa,Ua"]')).toBe("Finish");
});
