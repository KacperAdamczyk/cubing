import { expect, test } from "vitest";
import type { Triple } from "../types.js";
import { reverseTriple } from "./reverseTriple.js";

test("reverses a strip without changing the source row", () => {
	const row: Triple<number> = [1, 2, 3];
	expect(reverseTriple(row)).toEqual([3, 2, 1]);
	expect(row).toEqual([1, 2, 3]);
});
