import { isNotFound } from "@tanstack/solid-router";
import { expect, expectTypeOf, it } from "vitest";
import { byId } from "./byId.js";

it("returns the matching object with its extra fields intact", () => {
	const item = { id: "Ua", name: "U perm" };
	const found = byId([{ id: "Ub", name: "Other" }, item], "Ua");
	expectTypeOf(found).toEqualTypeOf<typeof item>();
	expect(found).toBe(item);
});

it("throws a router 404 for an unknown or mismatched ID", () => {
	expect(() => byId([{ id: "Ua" }], "ua")).toThrow(expect.toSatisfy(isNotFound));
	expect(() => byId([], "Ua")).toThrow(expect.toSatisfy(isNotFound));
});
