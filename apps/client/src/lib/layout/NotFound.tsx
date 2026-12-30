import { Link } from "@tanstack/solid-router";

export default function NotFound() {
	return (
		<div class="card card-dash items-center gap-4 border-base-300 p-10 text-center">
			<h1 class="page-title">Page not found</h1>
			<Link to="/" class="btn btn-primary">
				Browse algorithms
			</Link>
		</div>
	);
}
