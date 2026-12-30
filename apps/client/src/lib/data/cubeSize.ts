import { setSize } from "./setSize.js";
import type { Cube } from "./types.js";

export const cubeSize = (cube: Cube) => cube.sets.reduce((size, set) => size + setSize(set), 0);
