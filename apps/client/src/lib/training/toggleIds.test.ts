import { expect, it } from "vitest";
import { toggleIds } from "./toggleIds.js";

it("adds a group and returns the selection in tree order", () => {
	expect(toggleIds(new Set(["Aa"]), ["Ub", "Ua"], true)).toEqual(["Ua", "Ub", "Aa"]);
});

it("removes a group", () => {
	expect(toggleIds(new Set(["Ua", "Ub", "Aa"]), ["Ua", "Ub"], false)).toEqual(["Aa"]);
});

it("completes a partially selected group without changing the original selection", () => {
	const selected = new Set(["Ub"]);
	expect(toggleIds(selected, ["Ua", "Ub"], true)).toEqual(["Ua", "Ub"]);
	expect([...selected]).toEqual(["Ub"]);
});
