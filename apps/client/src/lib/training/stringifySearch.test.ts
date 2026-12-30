import { defaultParseSearch } from "@tanstack/solid-router";
import { expect, it } from "vitest";
import { stringifySearch } from "./stringifySearch.js";

it("keeps every comma readable", () => {
	expect(stringifySearch({ cases: "Ua,Ub,H", step: 2 })).toBe("?cases=Ua,Ub,H&step=2");
});

it("preserves the router's escaping for other characters", () => {
	const search = { cases: "A&B,C=D" };
	expect(defaultParseSearch(stringifySearch(search))).toEqual(search);
});
