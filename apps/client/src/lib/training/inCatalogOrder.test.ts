import { expect, it } from "vitest";
import { inCatalogOrder } from "./inCatalogOrder.js";

it("orders selected cases by catalog position and skips stale IDs", () => {
	expect(inCatalogOrder(new Set(["Aa", "unknown", "Ub", "Ua"]))).toEqual(["Ua", "Ub", "Aa"]);
});

it("keeps an empty selection empty", () => {
	expect(inCatalogOrder(new Set())).toEqual([]);
});
