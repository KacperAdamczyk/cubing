import { For, Show } from "solid-js";
import type { Algorithm } from "#lib/data/types.js";
import AlgorithmNotation from "./AlgorithmNotation";
import Icon from "./Icon";

function Verdict(props: { correct: boolean }) {
	const verdict = () => (props.correct ? "Algorithm is good" : "Algorithm is bad");
	return (
		<span
			role="img"
			aria-label={verdict()}
			data-tip={verdict()}
			class={
				props.correct
					? "tooltip tooltip-left tooltip-success text-success"
					: "tooltip tooltip-left tooltip-error text-error"
			}
		>
			<Icon name={props.correct ? "shield-check" : "circle-exclamation-point"} class="size-4" />
		</span>
	);
}

interface RowProps {
	algorithm: Algorithm;
	isMain: boolean;
	slim?: boolean;
}

function AlgorithmRow(props: RowProps) {
	const hasNotes = () =>
		(!props.slim || props.isMain) && (props.algorithm.mnemonics || props.algorithm.description);
	return (
		<div
			class={["flex flex-col gap-2", { "rounded-field bg-base-200/75 p-3.5 @xl:p-4": !props.slim }]}
		>
			<div class="flex items-center justify-between gap-2">
				<div class="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
					<Show when={!props.isMain}>
						<span class="eyebrow">{props.slim ? "Alt" : "Alternative"}</span>
					</Show>
					<AlgorithmNotation
						notation={props.algorithm.rotations}
						class={
							props.isMain
								? "text-base leading-relaxed font-semibold @md:text-lg @2xl:text-xl"
								: "text-sm leading-relaxed text-base-content/85 @lg:text-base"
						}
					/>
				</div>
				<Show when={!props.slim || !props.algorithm.correct}>
					<Verdict correct={props.algorithm.correct} />
				</Show>
			</div>
			<Show when={hasNotes()}>
				<div class="flex flex-col gap-1 text-left">
					<Show when={props.algorithm.mnemonics}>
						<p class="flex items-start gap-2 text-sm text-base-content/75">
							<Icon name="lightbulb" class="mt-0.5 size-4 shrink-0 text-(--type-accent)" />
							<span>{props.algorithm.mnemonics}</span>
						</p>
					</Show>
					<Show when={props.algorithm.description}>
						<p class={["text-sm text-muted", { "pl-6": !!props.algorithm.mnemonics }]}>
							{props.algorithm.description}
						</p>
					</Show>
				</div>
			</Show>
		</div>
	);
}

const slimLimit = 3;

export default function AlgorithmsList(props: { algorithms: Algorithm[]; slim?: boolean }) {
	const visible = () => (props.slim ? props.algorithms.slice(0, slimLimit) : props.algorithms);
	return (
		<div class="flex flex-col gap-2">
			<For each={visible()}>
				{(algorithm, index) => (
					<AlgorithmRow algorithm={algorithm} slim={props.slim} isMain={index() === 0} />
				)}
			</For>
			<Show when={props.slim && props.algorithms.length > slimLimit}>
				<span class="badge badge-soft badge-sm self-center font-semibold text-base-content/60">
					+{props.algorithms.length - slimLimit} more
				</span>
			</Show>
		</div>
	);
}
