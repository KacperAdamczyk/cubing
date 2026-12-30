import { expect, it } from "vitest";
import { cubeLabel } from "./cubeLabel.js";

it("displays cube dimensions with a multiplication sign", () => {
	expect(cubeLabel("3x3")).toBe("3×3 Cube");
	expect(cubeLabel("4×4")).toBe("4×4 Cube");
});
