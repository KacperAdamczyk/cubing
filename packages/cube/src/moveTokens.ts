export const faces = ["U", "D", "F", "B", "L", "R"] as const;
const wide = ["u", "d", "f", "b", "l", "r"] as const;
export const bases = [...faces, ...wide, "M", "E", "S", "x", "y", "z"] as const;
export const suffixes = ["", "'", "2", "2'"] as const;

export type MoveBase = (typeof bases)[number];
export type Move = `${MoveBase}${(typeof suffixes)[number]}`;
