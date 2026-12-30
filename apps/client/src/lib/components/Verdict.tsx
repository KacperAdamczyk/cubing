import Icon from "./Icon";

export default function Verdict(props: { correct: boolean }) {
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
