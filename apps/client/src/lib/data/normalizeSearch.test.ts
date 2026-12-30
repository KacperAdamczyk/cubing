import { expect, it } from "vitest";
import { normalizeSearch } from "./normalizeSearch.js";

it("normalizes case, multiplication signs, hyphens and repeated whitespace", () => {
	expect(normalizeSearch(" 3×3   OLL--21\t")).toBe("3x3 oll 21");
	expect(normalizeSearch("  --  ")).toBe("");
});
