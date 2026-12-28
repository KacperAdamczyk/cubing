import { createEffect, createMemo, For, type ParentProps, Show } from "solid-js";
import { catalog } from "#lib/data/catalog.js";
import type { CubeSet, Subset, ViewType } from "#lib/data/types.js";
import CubeView from "../cube/CubeView";

interface Selection {
	selected: ReadonlySet<string>;
	onToggle: (ids: string[], checked: boolean) => void;
}

interface GroupProps extends Selection {
	name: string;
	ids: string[];
	viewType?: ViewType;
	subset?: boolean;
}

const subsetIds = (subset: Subset) => subset.cases.map((c) => c.id);
const setIds = (set: CubeSet) => set.subsets.flatMap(subsetIds);

function Group(props: ParentProps<GroupProps>) {
	let checkbox!: HTMLInputElement;
	const count = createMemo(() => props.ids.filter((id) => props.selected.has(id)).length);

	// Indeterminate is a DOM property, so it must also be set after hydration.
	createEffect(
		() => count() > 0 && count() < props.ids.length,
		(partial) => {
			checkbox.indeterminate = partial;
		},
	);

	return (
		<li data-type={props.viewType}>
			<details open>
				<summary class={props.subset ? "font-medium" : "font-display text-[15px] font-bold"}>
					<input
						ref={checkbox}
						type="checkbox"
						class="checkbox checkbox-sm rounded-md"
						checked={count() > 0 && count() === props.ids.length}
						aria-label={`Select all ${props.name}`}
						onChange={(event) => props.onToggle(props.ids, event.currentTarget.checked)}
					/>
					<span class="flex items-center gap-2.5">
						<Show when={props.viewType}>
							<span class="size-2.5 rounded-[3px] bg-(--type-accent)" />
						</Show>
						{props.name}
					</span>
					<span class="justify-self-end text-[11px] font-semibold text-base-content/45 tabular-nums">
						{count()}/{props.ids.length}
					</span>
				</summary>
				<ul>{props.children}</ul>
			</details>
		</li>
	);
}

export default function SelectionTree(props: Selection) {
	return (
		<ul class="menu w-full gap-0.5 px-0">
			<For each={catalog}>
				{(cube) => (
					<Group {...props} ids={cube.sets.flatMap(setIds)} name={cube.name}>
						<For each={cube.sets}>
							{(set) => (
								<Group {...props} ids={setIds(set)} name={set.name} viewType={set.viewType}>
									<For each={set.subsets}>
										{(subset) => (
											<Group {...props} ids={subsetIds(subset)} name={subset.name} subset>
												<For each={subset.cases}>
													{(item) => (
														<li>
															<label>
																<input
																	type="checkbox"
																	class="checkbox checkbox-sm rounded-md"
																	checked={props.selected.has(item.id)}
																	onChange={(event) =>
																		props.onToggle([item.id], event.currentTarget.checked)
																	}
																/>
																<span class="flex items-center gap-2.5">
																	<span class="size-8 shrink-0" aria-hidden="true">
																		<CubeView algorithm={item.setup} type={set.viewType} />
																	</span>
																	{item.name}
																</span>
															</label>
														</li>
													)}
												</For>
											</Group>
										)}
									</For>
								</Group>
							)}
						</For>
					</Group>
				)}
			</For>
		</ul>
	);
}
