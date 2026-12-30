import { expect, it } from "vitest";
import { parseCaseIds } from "./parseCaseIds.js";

it("reads an ordered, de-duplicated list and ignores blanks", () => {
	expect(parseCaseIds({ cases: "Ub,Ua,,Ub, Aa" })).toEqual(["Ub", "Ua", "Aa"]);
});

it("is empty when the param is missing", () => {
	expect(parseCaseIds({})).toEqual([]);
});

it("keeps URL order and drops stale case IDs", () => {
	expect(parseCaseIds({ cases: "Aa,nope,Ua,Aa" })).toEqual(["Aa", "Ua"]);
});
