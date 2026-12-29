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
		<header data-type={props.viewType ?? "all"}>
			<Show when={props.eyebrow}>
				<p class="mb-1.5 flex items-center gap-2 text-sm font-medium text-(--type-accent)">
					<Show when={props.viewType}>
						<span class="size-2.5 rounded-[3px] bg-current" aria-hidden="true" />
					</Show>
					{props.eyebrow}
				</p>
			</Show>
			<div class="flex flex-wrap items-center gap-x-4 gap-y-2">
				<h1 class="page-title">{props.title}</h1>
				<ul class="flex flex-wrap items-center gap-2">
					<For each={props.stats}>
						{(stat) => (
							<li class="badge border-base-300 bg-base-100 text-[0.82rem] font-medium text-muted">
								{stat}
							</li>
						)}
					</For>
				</ul>
			</div>
			<Show when={props.description}>
				<p class="mt-2 max-w-prose text-sm text-muted sm:text-base">{props.description}</p>
			</Show>
		</header>
	);
}
