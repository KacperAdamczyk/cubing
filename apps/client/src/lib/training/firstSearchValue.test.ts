import { expect, it } from "vitest";
import { firstSearchValue } from "./firstSearchValue.js";

it("keeps single values unchanged", () => {
	expect(firstSearchValue("Ua,Ub")).toBe("Ua,Ub");
	expect(firstSearchValue(0)).toBe(0);
	expect(firstSearchValue(undefined)).toBeUndefined();
});

it("takes the first repeated value even when it is blank", () => {
	expect(firstSearchValue(["Ua", "Ub"])).toBe("Ua");
	expect(firstSearchValue(["", "Ub"])).toBe("");
	expect(firstSearchValue([])).toBeUndefined();
});
