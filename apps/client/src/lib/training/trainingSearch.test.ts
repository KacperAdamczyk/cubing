import { defaultParseSearch } from "@tanstack/solid-router";
import { expect, it } from "vitest";
import { parseCaseIds } from "./parseCaseIds.js";
import { parseStep } from "./parseStep.js";
import { stringifySearch } from "./stringifySearch.js";
import { trainingSearch } from "./trainingSearch.js";
import { validateTrainingSearch } from "./validateTrainingSearch.js";

it("keeps commas readable and omits an empty selection / first step", () => {
	expect(stringifySearch(trainingSearch(["Ua", "Ub"]))).toBe("?cases=Ua,Ub");
	expect(stringifySearch(trainingSearch([]))).toBe("");
	expect(stringifySearch(trainingSearch(["Ua"], 0))).toBe("?cases=Ua");
	expect(stringifySearch(trainingSearch(["Ua", "Ub"], 1))).toBe("?cases=Ua,Ub&step=2");
});

it("round-trips through the router's search parser", () => {
	const url = stringifySearch(trainingSearch(["F2L-6-FR", "OLL-21"], 1));
	const search = validateTrainingSearch(defaultParseSearch(url));
	expect(parseCaseIds(search)).toEqual(["F2L-6-FR", "OLL-21"]);
	expect(parseStep(search, 2)).toBe(1);
});
