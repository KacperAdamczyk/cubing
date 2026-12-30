import { defaultParseSearch } from "@tanstack/solid-router";
import { expect, it } from "vitest";
import { validateTrainingSearch } from "./validateTrainingSearch.js";

const parse = (query: string) => validateTrainingSearch(defaultParseSearch(query));

it("accepts encoded separators, repeated keys and invalid inputs", () => {
	expect(parse("?cases=Ub%2CUa&cases=Aa&step=2&step=3")).toEqual({ cases: "Ub,Ua", step: 2 });
	expect(parse("?cases=%7B%7D").cases).toBeUndefined();
	expect(parse("?step=true").step).toBeUndefined();
});

it.each(["nope", "2extra", "2.5", "9007199254740992"])("rejects an invalid step of %s", (step) => {
	expect(parse(`?step=${step}`).step).toBeUndefined();
});

it("accepts safe integer steps from the router or the URL", () => {
	expect(validateTrainingSearch({ step: 2 }).step).toBe(2);
	expect(validateTrainingSearch({ step: "002" }).step).toBe(2);
	expect(validateTrainingSearch({ step: "0" }).step).toBe(0);
});
