import { Link, useParams } from "@tanstack/solid-router";
import { For } from "solid-js";
import type { Subset } from "#lib/data/types.js";
import { exactMatch } from "./exactMatch.js";

export default function SubsetMenu(props: { cubeId: string; subset: Subset; searching: boolean }) {
	const route = useParams({ strict: false });
	const params = () => ({
		cubeId: props.cubeId,
		setId: props.subset.setId,
		subsetId: props.subset.id,
	});

	return (
		<li>
			<Link
				to="/$cubeId/$setId/$subsetId"
				params={params()}
				activeOptions={exactMatch}
				class="mr-9 py-2 text-muted aria-[current=page]:text-(--type-accent)"
			>
				{props.subset.name}
			</Link>
			<details
				open={
					props.searching || props.subset.cases.length === 1 || route().subsetId === props.subset.id
				}
			>
				<summary class="absolute top-0 right-0 size-9 place-content-center text-muted hover:text-base-content">
					<span class="sr-only">{props.subset.name} cases</span>
				</summary>
				<ul>
					<For each={props.subset.cases}>
						{(item) => (
							<li>
								<Link
									to="/$cubeId/$setId/$subsetId/$caseId"
									params={{ ...params(), caseId: item.id }}
									activeOptions={exactMatch}
									class="py-2 text-muted aria-[current=page]:text-(--type-accent)"
								>
									{item.name}
								</Link>
							</li>
						)}
					</For>
				</ul>
			</details>
		</li>
	);
}
