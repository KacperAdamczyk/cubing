import type { Case } from "#lib/data/types.js";
import CubeView from "../cube/CubeView";
import type { SelectionProps } from "./types.js";

export default function CaseOption(props: SelectionProps & { item: Case }) {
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
					<CubeView diagram={props.item.diagram} />
				</span>
				{props.item.name}
			</label>
		</li>
	);
}
