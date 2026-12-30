import { expect, it } from "vitest";
import { groupNotation } from "./groupNotation.js";

it("keeps triggers and adjustments together while normalizing spaces", () => {
	expect(groupNotation("  y  ( R   U R' )\n[ U2 ]  F ")).toEqual([
		"y ",
		"(R U R')",
		" ",
		"[U2]",
		" F",
	]);
});

it("leaves ordinary moves in a single group", () => {
	expect(groupNotation("  R  U\tR'  ")).toEqual(["R U R'"]);
});

it("separates adjacent groups without inserting spaces", () => {
	expect(groupNotation("(R U)[U2]")).toEqual(["", "(R U)", "", "[U2]", ""]);
});
