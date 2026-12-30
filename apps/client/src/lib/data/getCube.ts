import catalog from "virtual:catalog";
import { byId } from "./byId.js";
import type { CubeParams } from "./types.js";

export const getCube = ({ cubeId }: CubeParams) => byId(catalog, cubeId);
