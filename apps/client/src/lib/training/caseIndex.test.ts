import { expect, it } from "vitest";
import { caseIds, casesById } from "./caseIndex.js";

it("indexes cases in catalog order with their ancestors", () => {
	expect(caseIds.filter((id) => ["Aa", "Ua", "Ub"].includes(id))).toEqual(["Ua", "Ub", "Aa"]);
	expect(casesById.get("Aa")).toMatchObject({
		case: { id: "Aa" },
		cube: { id: "3x3" },
		set: { viewType: "PLL" },
		subset: { id: "Corners-Only" },
	});
});
