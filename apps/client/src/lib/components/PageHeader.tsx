import { For, Show } from "solid-js";
import type { ViewType } from "#lib/data/types.js";

interface Props {
	title: string;
	eyebrow?: string;
	description?: string;
	stats: string[];
	viewType?: ViewType;
}

export default function PageHeader(props: Props) {
	return (
		<header
			data-type={props.viewType ?? "all"}
			class="flex flex-wrap items-end justify-between gap-x-6 gap-y-3"
		>
			<div class="min-w-0">
				<Show when={props.eyebrow}>
					<p class="mb-1 text-sm font-semibold text-base-content/55">{props.eyebrow}</p>
				</Show>
				<div class="flex items-center gap-3">
					<Show when={props.viewType}>
						<span class="size-3.5 shrink-0 rounded-[4px] bg-(--type-accent)" aria-hidden="true" />
					</Show>
					<h1 class="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
						{props.title}
					</h1>
				</div>
				<Show when={props.description}>
					<p class="mt-2 max-w-prose text-sm text-base-content/65 sm:text-base">
						{props.description}
					</p>
				</Show>
			</div>
			<ul class="flex flex-wrap items-center gap-2">
				<For each={props.stats}>
					{(stat) => (
						<li class="badge badge-sm border-base-300 bg-base-100 font-semibold text-base-content/70 shadow-xs">
							{stat}
						</li>
					)}
				</For>
			</ul>
		</header>
	);
}
