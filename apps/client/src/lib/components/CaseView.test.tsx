import { expect, it } from "vitest";
import { render } from "#lib/test/render.js";
import { renderAt } from "#lib/test/renderAt.js";
import { casesById } from "#lib/training/caseIndex.js";
import CaseView from "./CaseView";

const item = casesById.get("Ua")!.case;

it("renders a compact case with its supplied heading and setup", () => {
	const view = render(() => (
		<CaseView case={item} viewType="PLL">
			Practice Ua
		</CaseView>
	));
	expect(view.elements("article")).toMatchObject([{ id: "Ua", "data-type": "PLL" }]);
	expect(view.text("h2")).toBe("Practice Ua");
	expect(view.text("p .font-mono")).toBe(item.setup);
	expect(view.elements('[role="img"]')).toHaveLength(0);
});

it("links a detailed case back to its position in the subset", async () => {
	const view = await renderAt("/3x3/PLL/Edges-Only/Ua", () => (
		<CaseView case={item} viewType="PLL" subsetName="Edges Only" large />
	));
	expect(view.text("h1")).toBe("Ua");
	expect(view.text('a[href="/3x3/PLL/Edges-Only#Ua"]')).toBe("Edges Only");
	expect(view.elements('[aria-label="Algorithm is good"]')).toHaveLength(item.algorithms.length);
});
