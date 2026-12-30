# Cube engine

The `cube` workspace simulates a 3×3 cube in plain TypeScript. It has no runtime
dependencies. Import functions and types from [the package root](../index.ts).
The catalog build uses the engine to prepare diagrams and verify solutions.

## Apply moves

```ts
import { applyMoves, createCube, isCubeSolved, type Move } from "cube";

const start = createCube();
const scrambled = applyMoves("R U R' U'", start);
const undo = ["U", "R", "U'", "R'"] as const satisfies readonly Move[];
isCubeSolved(applyMoves(undo, scrambled)); // true
```

`applyMoves(input, cube?)` accepts notation or a readonly list of canonical
moves. It starts with a solved cube when you omit the second argument. You can
reuse the same starting cube for several solutions. A non-empty sequence
returns a frozen cube and leaves the input untouched. An empty move list
returns the starting cube unchanged.

### Notation

[moveTokens.ts](./moveTokens.ts) defines the `Move` type and the tokens shared by
[isMove](./isMove.ts) and [movesFromString](./movesFromString.ts).

| Turn | Base symbols |
| --- | --- |
| Outer face | `U D F B L R` |
| Wide turn | `u d f b l r` |
| Middle slice | `M E S` |
| Whole cube | `x y z` |

Each base accepts the suffixes `'`, `2` and `2'`. The two half turns have
the same effect. `isMove(value)` checks for one of the 72 canonical tokens.

`movesFromString(text)` handles compact and spaced notation, normalizes wide
turns such as `Rw` to `r`, accepts `′` and `’` as primes, and normalizes `R'2`
to `R2'`. Parentheses and square brackets group moves for display. A bracketed
adjustment such as `[U2]` runs once.

The default parser skips unknown characters for compatibility with existing
diagrams. Use `movesFromString(text, { strict: true })` for verification.
It throws a `SyntaxError` on unrecognized characters, unsupported notation
such as `(R U)2` or `[R,U]`, and empty or mismatched groups. Parse a setup and its
solution separately so a closing bracket in one cannot repair the other.

## Render a diagram

```ts
import { algorithmToFaces, Color, Face, getAdjacentPieces } from "cube";

const faces = algorithmToFaces({
  algorithm: "R U R' U R U2 R'",
  orientation: { U: Color.Y, F: Color.G },
});
const top = faces.U;
const ring = getAdjacentPieces(faces, Face.U);
```

- `createCube({ orientation })` and `algorithmToFaces({ algorithm, orientation })`
  both default to white up, green front. The `ColorOrientation` type allows
  the 24 physically possible pairs.
- `toFaceGrids(cube)` returns the original face of each sticker.
  `toColoredFaceGrids(cube, orientation?)` returns the corresponding colors.
  Pass a different orientation to recolor a cube without replaying the moves.
- `FaceGrids<T>` maps each `Face` to a 3×3 `FaceGrid<T>` read top to bottom,
  left to right while looking at that face. `getAdjacentPieces(grids, face)`
  returns the surrounding strips keyed by `Side.Top`, `Side.Right`,
  `Side.Bottom` and `Side.Left`, in display order. Each strip is a fresh array.

## Verify a solution

```ts
import { applyMoves, isStageSolved, movesFromString } from "cube";

const setup = movesFromString("R U2 R' U' R U' R'", { strict: true });
const answer = movesFromString("R U R' U R U2 R'", { strict: true });
const result = applyMoves([...setup, ...answer]);
isStageSolved(result, "OLL"); // true
```

`isStageSolved(cube, stage)` checks the last layer on top. It compares stickers
to the current centers so a whole-cube rotation of a solved cube stays solved.

| `SolveStage` | Required state |
| --- | --- |
| `F2L` | The bottom face and the lower two rows on every side match their centers. |
| `OLL` | F2L is solved and every sticker on top matches its center. |
| `PLL` | The entire cube is solved, equivalent to `isCubeSolved(cube)`. |

## Implementation and tests

Each utility lives next to its Vitest suite, for example
[applyMoves.ts](./applyMoves.ts) and [applyMoves.test.ts](./applyMoves.test.ts).
The [package entry point](../index.ts) lists the public API. Within the engine,
import each utility directly. Shared implementation details live in `internal/`.

- [createCubeState](./internal/createCubeState.ts) builds 8 corners, 12 edges and
  6 centers. Each index in `Cube.state` follows a physical piece. Its `stickers`
  record maps the six current directions to original faces or `undefined`.
- [applyMoves](./applyMoves.ts) uses one private working copy for the sequence.
  [turnInPlace](./internal/turnInPlace.ts) visits each piece once per turn,
  selecting pieces by their current directions and cycling four sticker positions.
- [projectFaceGrids](./internal/projectFaceGrids.ts) names a piece's position by
  its outward directions in alphabetical order, such as `FRU`. Both
  [toFaceGrids](./toFaceGrids.ts) and [toColoredFaceGrids](./toColoredFaceGrids.ts)
  use this projection. [expandColors](./internal/expandColors.ts) derives the
  six colors from the chosen [color scheme](./colorSchemes.ts).

In `packages/cube`, use `bun run test` for the full suite or
`bun run test src/applyMoves.test.ts` for a single utility. Run `bun run test:watch`
to rerun affected tests as you edit.

From the repository root, `bun run test` also verifies each stored solution
against its setup and stage. Run `bun run typecheck` to check Vitest's
`expectTypeOf` assertions and the generated declarations against the client.
