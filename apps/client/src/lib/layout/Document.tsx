import { HeadContent, Scripts } from "@tanstack/solid-router";
import { Loading, type ParentProps } from "solid-js";

export default function Document(props: ParentProps) {
	return (
		<html lang="en" data-theme="dark">
			<head>
				<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0e0f16" />
				<meta name="theme-color" media="(prefers-color-scheme: light)" content="#f5f6fb" />
				<script>
					{
						'try { if (localStorage.getItem("theme") === "light") document.documentElement.dataset.theme = "light" } catch {}'
					}
				</script>
				<HeadContent />
			</head>
			<body>
				<Loading>{props.children}</Loading>
				<Scripts />
			</body>
		</html>
	);
}
