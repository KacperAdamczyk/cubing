import catalog from "virtual:catalog";
import { For } from "solid-js";
import { setIds } from "#lib/training/setIds.js";
import { subsetIds } from "#lib/training/subsetIds.js";
import CaseOption from "./CaseOption";
import SelectionGroup from "./SelectionGroup";
import type { SelectionProps } from "./types.js";

export default function SelectionTree(props: SelectionProps) {
	return (
		<ul class="@container">
			<For each={catalog}>
				{(cube) => (
					<SelectionGroup {...props} ids={cube.sets.flatMap(setIds)} name={cube.name}>
						<For each={cube.sets}>
							{(set) => (
								<SelectionGroup
									{...props}
									ids={setIds(set)}
									name={set.name}
									viewType={set.viewType}
								>
									<For each={set.subsets}>
										{(subset) => (
											<SelectionGroup {...props} ids={subsetIds(subset)} name={subset.name} subset>
												<For each={subset.cases}>
													{(item) => <CaseOption {...props} item={item} />}
												</For>
											</SelectionGroup>
										)}
									</For>
								</SelectionGroup>
							)}
						</For>
					</SelectionGroup>
				)}
			</For>
		</ul>
	);
}
