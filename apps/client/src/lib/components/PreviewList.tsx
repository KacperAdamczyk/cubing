import { Link } from "@tanstack/solid-router";
import { createMemo, For } from "solid-js";
import { cubes } from "#lib/assets/cubes.js";
import { getPreviews, type PreviewSource } from "#lib/data/getPreviews.js";
import CubeView from "./cube/CubeView";

export default function PreviewList(props: PreviewSource) {
	const items = createMemo(() => getPreviews(props));
	const layout = () => {
		if ("cube" in props) return "grid-cols-4";
		return items().length > 4 ? "grid-cols-3 @4xl:grid-cols-6" : "grid-cols-2 @xl:grid-cols-4";
	};

	return (
		<nav aria-label={"cube" in props ? "Sets" : "Subsets"} class="@container">
			<div class={`grid gap-2 @xl:gap-3 ${layout()}`}>
				<For each={items()}>
					{(item) => (
						<Link
							{...item.link}
							data-type={item.viewType}
							activeOptions={{ exact: true, includeSearch: false }}
							activeProps={{
								class: "border-(--type-accent) bg-(--type-tint) text-(--type-accent)",
							}}
							inactiveProps={{ class: "interactive border-base-300 bg-base-100" }}
							class="card card-border items-center gap-2 rounded-2xl px-1 py-3 @xl:gap-3 @xl:px-2 @xl:py-4"
						>
							<div class="size-10 @xl:size-14" aria-hidden="true">
								{item.diagram ? (
									<CubeView diagram={item.diagram} />
								) : (
									<img src={cubes[item.viewType]} alt="" />
								)}
							</div>
							<span class="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-center text-xs leading-tight font-medium @xl:text-sm @4xl:text-[0.94rem]">
								{item.name}
								<span
									class={[
										"badge badge-sm min-w-5 border-0 bg-base-content/7 px-1.5 text-xs font-medium text-muted",
										{
											"@max-xl:absolute @max-xl:top-1.5 @max-xl:right-1.5 @max-xl:bg-transparent @max-xl:px-0":
												"set" in props,
										},
									]}
								>
									{item.size}
								</span>
							</span>
						</Link>
					)}
				</For>
			</div>
		</nav>
	);
}
