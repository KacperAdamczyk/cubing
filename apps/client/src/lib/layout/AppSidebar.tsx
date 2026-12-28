import Dumbbell from "@lucide/solid/icons/dumbbell";
import Search from "@lucide/solid/icons/search";
import { Link } from "@tanstack/solid-router";
import { createMemo, createSignal, For } from "solid-js";
import favicon from "#lib/assets/favicon.svg";
import { searchCatalog, setSize } from "#lib/data/catalog.js";
import type { CubeSet, Subset } from "#lib/data/types.js";

const exact = { exact: true, includeSearch: false };
const activeClass = "menu-active shadow-[inset_3px_0_0_0_var(--type-accent)]";

export default function AppSidebar() {
	const [query, setQuery] = createSignal("");
	const filtered = createMemo(() => searchCatalog(query()));

	return (
		<aside class="flex min-h-full w-72 flex-col gap-3 border-r border-base-300 bg-base-100 p-4">
			<Link to="/" activeOptions={exact} class="flex items-center gap-2.5 px-1 py-1">
				<img src={favicon} alt="" class="size-8 drop-shadow-sm" />
				<span class="font-display text-lg font-extrabold tracking-tight">My Cubing Algs</span>
			</Link>
			<label class="input input-sm w-full">
				<Search class="size-4 opacity-50" />
				<input
					type="search"
					aria-label="Search for algs"
					placeholder="Search for algs"
					value={query()}
					onInput={(event) => setQuery(event.currentTarget.value)}
				/>
			</label>
			<Link
				to="/train"
				class="btn btn-primary btn-sm justify-start gap-2"
				inactiveProps={{ class: "btn-soft" }}
			>
				<Dumbbell class="size-4" aria-hidden="true" />
				Training
			</Link>
			<ul class="menu w-full grow flex-nowrap gap-0.5 overflow-y-auto px-0">
				<For
					each={filtered()}
					fallback={
						<li class="px-3 py-6 text-center text-sm text-base-content/50">
							No algs match “{query()}”.
						</li>
					}
				>
					{(cube) => (
						<>
							<li class="menu-title px-0">
								<Link
									to="/$cubeId"
									params={{ cubeId: cube.id }}
									activeOptions={exact}
									activeProps={{ class: "text-base-content" }}
									inactiveProps={{ class: "text-base-content/50" }}
									class="text-xs font-bold"
								>
									{cube.name}
								</Link>
							</li>
							<For each={cube.sets}>{(set) => <SetMenu set={set} />}</For>
						</>
					)}
				</For>
			</ul>
		</aside>
	);
}

function SetMenu(props: { set: CubeSet }) {
	const params = () => ({ cubeId: props.set.cubeId, setId: props.set.id });
	return (
		<li
			data-type={props.set.viewType}
			class="[--menu-active-bg:var(--type-soft)] [--menu-active-fg:var(--color-base-content)]"
		>
			<Link
				to="/$cubeId/$setId"
				params={params()}
				activeOptions={exact}
				activeProps={{ class: activeClass }}
				class="font-display gap-2.5 text-[15px] font-bold transition-colors"
			>
				<span class="size-2.5 rounded-[3px] bg-(--type-accent)" />
				{props.set.name}
				<span class="badge badge-ghost badge-xs font-sans font-bold text-base-content/55">
					{setSize(props.set)}
				</span>
			</Link>
			<ul class="border-base-300">
				<For each={props.set.subsets}>
					{(subset) => <SubsetMenu cubeId={props.set.cubeId} subset={subset} />}
				</For>
			</ul>
		</li>
	);
}

const menuLink = {
	activeOptions: exact,
	activeProps: { class: `font-medium ${activeClass}` },
	class: "transition-colors",
};

function SubsetMenu(props: { cubeId: string; subset: Subset }) {
	const params = () => ({
		cubeId: props.cubeId,
		setId: props.subset.setId,
		subsetId: props.subset.id,
	});
	return (
		<li>
			<Link to="/$cubeId/$setId/$subsetId" params={params()} {...menuLink}>
				{props.subset.name}
				<span class="ml-auto text-[11px] font-semibold text-base-content/40">
					{props.subset.cases.length}
				</span>
			</Link>
			<ul>
				<For each={props.subset.cases}>
					{(item) => (
						<li>
							<Link
								to="/$cubeId/$setId/$subsetId/$caseId"
								params={{ ...params(), caseId: item.id }}
								{...menuLink}
							>
								{item.name}
							</Link>
						</li>
					)}
				</For>
			</ul>
		</li>
	);
}
