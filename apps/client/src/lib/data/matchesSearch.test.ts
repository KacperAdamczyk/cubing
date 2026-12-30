import { expect, it } from "vitest";
import { matchesSearch } from "./matchesSearch.js";

const item = { id: "OLL-21", name: "3×3 Cross" };

it("matches normalized fragments of a name or ID", () => {
	expect(matchesSearch(item, "3x3 cr")).toBe(true);
	expect(matchesSearch(item, "oll 21")).toBe(true);
});

it("does not combine an ID and a name into one match", () => {
	expect(matchesSearch(item, "21 3x3")).toBe(false);
});
