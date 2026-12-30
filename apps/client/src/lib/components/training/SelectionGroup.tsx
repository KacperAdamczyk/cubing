import { createEffect, createMemo, type ParentProps, Show } from "solid-js";
import Icon from "#lib/components/Icon.js";
import type { ViewType } from "#lib/data/types.js";
import type { SelectionProps } from "./types.js";

interface Props extends SelectionProps {
	name: string;
	ids: string[];
	viewType?: ViewType;
	subset?: boolean;
}

export default function SelectionGroup(props: ParentProps<Props>) {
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
					<Icon
						name="chevron-down"
						class="size-4 shrink-0 text-muted motion-safe:transition-transform"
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
