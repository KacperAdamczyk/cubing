import { createFileRoute } from "@tanstack/solid-router";
import Home from "#lib/pages/Home.js";

export const Route = createFileRoute("/")({ component: Home });
