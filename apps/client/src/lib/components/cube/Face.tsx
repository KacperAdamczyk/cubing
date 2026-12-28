import { type AdjacentPieces, Color, type FaceGrid } from "cube";
import { createMemo, For } from "solid-js";

interface Props {
	face: FaceGrid<Color>;
	maskedColors: readonly Color[];
	adjacentPieces?: AdjacentPieces<Color>;
}

const colors = {
	[Color.G]: "bg-cube-green",
	[Color.R]: "bg-cube-red",
	[Color.B]: "bg-cube-blue",
	[Color.O]: "bg-cube-orange",
	[Color.Y]: "bg-cube-yellow",
	[Color.W]: "bg-cube-white",
};

export default function Face(props: Props) {
	// Keep the same 3×3 centre for both projections. Last-layer views add a
	// thin strip of stickers from each adjacent face around its four edges.
	const pieces = createMemo(() => {
		const adjacent = props.adjacentPieces;
		const grid: { color: Color; row: number; column: number }[] = [];
		adjacent?.Top.forEach((color, i) => {
			grid.push({ color, row: 1, column: i + 2 });
		});
		props.face.forEach((line, i) => {
			const row = i + 2;
			if (adjacent) grid.push({ color: adjacent.Left[i], row, column: 1 });
			line.forEach((color, j) => {
				grid.push({ color, row, column: j + 2 });
			});
			if (adjacent) grid.push({ color: adjacent.Right[i], row, column: 5 });
		});
		adjacent?.Bottom.forEach((color, i) => {
			grid.push({ color, row: 5, column: i + 2 });
		});
		return grid;
	});

	return (
		<div
			class={`grid aspect-square h-full w-full gap-[2%] ${
				props.adjacentPieces
					? "grid-cols-cube grid-rows-cube"
					: "grid-cols-cube-flat grid-rows-cube-flat"
			}`}
		>
			<For each={pieces()} keyed={false}>
				{(piece) => (
					<div
						class={`rounded ${props.maskedColors.includes(piece().color) ? "bg-cube-blank" : colors[piece().color]}`}
						style={{ "grid-row-start": piece().row, "grid-column-start": piece().column }}
					/>
				)}
			</For>
		</div>
	);
}
