import ChevronDown from "@lucide/solid/icons/chevron-down";
import { createEffect, createMemo, For, type ParentProps, Show } from "solid-js";
import { catalog } from "#lib/data/catalog.js";
import type { Case, CubeSet, Subset, ViewType } from "#lib/data/types.js";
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
		<li
			data-type={props.viewType}
			class={[
				"relative",
				{ "rounded-box border border-base-300 bg-base-100 px-4 py-2 @xl:px-6": !!props.viewType },
			]}
		>
			<input
				ref={checkbox}
				type="checkbox"
				class={[
					"checkbox checkbox-sm checkbox-primary absolute top-3 scroll-mb-28 rounded-md",
					{
						"mt-2": !!props.viewType,
					},
				]}
				checked={count() > 0 && count() === props.ids.length}
				aria-label={`Select all ${props.name}`}
				onChange={(event) => props.onToggle(props.ids, event.currentTarget.checked)}
			/>
			<details open class="[&[open]>summary>svg]:rotate-180">
				<summary class="ml-8 flex min-h-11 scroll-mb-28 cursor-pointer items-center gap-2 rounded-md hover:text-primary">
					<Show when={props.viewType}>
						<span class="size-2.5 shrink-0 rounded-[3px] bg-(--type-accent)" />
					</Show>
					<span
						class={props.subset ? "text-sm font-medium @xl:text-base" : "text-lg font-semibold"}
					>
						{props.name}
					</span>
					<span class="ml-auto shrink-0 text-[0.8rem] font-medium text-muted tabular-nums">
						{count()} / {props.ids.length}
					</span>
					<ChevronDown
						class="size-4 shrink-0 text-muted motion-safe:transition-transform"
						aria-hidden="true"
					/>
				</summary>
				<ul
					class={
						props.subset
							? "grid grid-cols-2 gap-2 pt-1.5 pb-3 @md:grid-cols-3 @2xl:grid-cols-4 @4xl:grid-cols-5"
							: props.viewType
								? "divide-y divide-base-300 border-t border-base-300"
								: "mt-2 flex flex-col gap-4"
					}
				>
					{props.children}
				</ul>
			</details>
		</li>
	);
}

function CaseOption(props: Selection & { item: Case; viewType: ViewType }) {
	return (
		<li class="@container">
			<label
				class={[
					"relative flex h-full cursor-pointer flex-col items-center justify-center gap-1.5 rounded-field border border-base-300 bg-base-200/50 px-2 py-2.5 text-[0.8125rem]",
					"hover:border-primary/60 has-checked:border-primary/70 has-checked:bg-primary/10",
					"has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary",
					"@[9rem]:flex-row @[9rem]:justify-start @[11rem]:gap-2.5 @[11rem]:px-3 @[11rem]:text-sm",
				]}
			>
				<input
					type="checkbox"
					class="checkbox checkbox-sm checkbox-primary absolute top-2 left-2 shrink-0 scroll-mb-28 rounded-md focus-visible:outline-none @[9rem]:static"
					checked={props.selected.has(props.item.id)}
					onChange={(event) => props.onToggle([props.item.id], event.currentTarget.checked)}
				/>
				<span class="size-9 shrink-0 @[9rem]:size-7 @[11rem]:size-9" aria-hidden="true">
					<CubeView algorithm={props.item.setup} type={props.viewType} />
				</span>
				{props.item.name}
			</label>
		</li>
	);
}

export default function SelectionTree(props: Selection) {
	return (
		<ul class="@container">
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
													{(item) => <CaseOption {...props} item={item} viewType={set.viewType} />}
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
