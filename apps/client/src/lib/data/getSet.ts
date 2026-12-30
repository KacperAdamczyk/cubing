import { byId } from "./byId.js";
import { getCube } from "./getCube.js";
import type { SetParams } from "./types.js";

export function getSet(params: SetParams) {
	const cube = getCube(params);
	return { cubeName: cube.name, set: byId(cube.sets, params.setId) };
}
