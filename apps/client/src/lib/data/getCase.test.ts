import { isNotFound } from "@tanstack/solid-router";
import { expect, it } from "vitest";
import { getCase } from "./getCase.js";

const oll = { cubeId: "3x3", setId: "OLL", subsetId: "Oriented-Edges" };

it("returns a case with its default algorithm and inherited view type", () => {
	const view = getCase({ ...oll, caseId: "OLL-21" });
	expect(view.current.defaultAlgorithmId).toBe("OLL-21__0");
	expect(view.current.algorithms[0].id).toBe(view.current.defaultAlgorithmId);
	expect(view.viewType).toBe("OLL");
	expect(view.subsetName).toBe("Oriented Edges");
});

it("computes adjacent cases without wrapping at either end", () => {
	const first = getCase({ ...oll, caseId: "OLL-21" });
	const last = getCase({ ...oll, caseId: "OLL-27" });
	expect(first.previous).toBeUndefined();
	expect(first.next?.id).toBe("OLL-22");
	expect(first.position).toBe(1);
	expect(last.previous?.id).toBe("OLL-26");
	expect(last.next).toBeUndefined();
	expect(last.position).toBe(last.total);
});

it("finds the previous and next case within the same subset", () => {
	const view = getCase({ ...oll, caseId: "OLL-24" });
	expect([view.previous?.id, view.current.id, view.next?.id]).toEqual([
		"OLL-23",
		"OLL-24",
		"OLL-25",
	]);
	expect(view.position).toBe(4);
	expect(view.total).toBe(7);
});

it.each([{ cubeId: "2x2" }, { setId: "PLL" }, { subsetId: "Edges-Only" }, { caseId: "Ua" }])(
	"rejects an inconsistent path %o",
	(change) => {
		expect(() => getCase({ ...oll, caseId: "OLL-21", ...change })).toThrow(
			expect.toSatisfy(isNotFound),
		);
	},
);
