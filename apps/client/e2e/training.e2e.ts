import { expect, test } from "@playwright/test";

test.afterEach(async ({ page }) => {
	expect(await page.pageErrors()).toEqual([]);
});

test("the picker keeps individual and group controls in sync with the URL", async ({ page }) => {
	const main = page.getByRole("main");
	const checkbox = (name: string) => main.getByRole("checkbox", { name, exact: true });
	await page.goto("/train");
	await expect(main.getByText("Nothing selected yet")).toBeVisible();
	await checkbox("Ub").check();
	await expect(page).toHaveURL("/train?cases=Ub");
	await expect(checkbox("Select all Edges Only")).toBeChecked({ indeterminate: true });
	await checkbox("Ua").check();
	await expect(page).toHaveURL("/train?cases=Ua,Ub");
	await expect(main.getByRole("link", { name: "Start training" })).toHaveAttribute(
		"href",
		"/train/session?cases=Ua,Ub",
	);
	await checkbox("Select all Edges Only").check();
	await expect(page).toHaveURL("/train?cases=Ua,Ub,H,Z");
	await expect(checkbox("H")).toBeChecked();
	await page.reload();
	await expect(checkbox("Select all Edges Only")).toBeChecked();
	await main.getByRole("button", { name: "Select all" }).click();
	await expect(checkbox("Select all 3x3")).toBeChecked();
	await expect(main.getByRole("button", { name: "Select all" })).toBeDisabled();
	await main.getByRole("button", { name: "Clear" }).click();
	await expect(page).toHaveURL("/train");
	await expect(main.getByRole("link", { name: "Start training" })).toHaveCount(0);
});

test("deselecting a subset keeps cases in other subsets selected", async ({ page }) => {
	const main = page.getByRole("main");
	const checkbox = (name: string) => main.getByRole("checkbox", { name, exact: true });
	await page.goto("/train?cases=Ua,Ub,H,Z,Aa");

	const edges = checkbox("Select all Edges Only");
	await expect(edges).toBeChecked();
	await expect(checkbox("Select all PLL")).toBeChecked({ indeterminate: true });
	await edges.uncheck();
	await expect(page).toHaveURL("/train?cases=Aa");
	await expect(checkbox("Ua")).not.toBeChecked();
	await expect(checkbox("Aa")).toBeChecked();
	await expect(main.getByText("1 case selected")).toBeVisible();

	await checkbox("Aa").uncheck();
	await expect(page).toHaveURL("/train");
	await expect(checkbox("Select all PLL")).not.toBeChecked();
	await expect(checkbox("Select all PLL")).toHaveJSProperty("indeterminate", false);
});

test("the session resets the solution between steps and keeps the selected cases", async ({
	page,
}) => {
	const main = page.getByRole("main");
	const reveal = main.getByRole("button", { name: "Reveal solution" });
	const next = main.getByRole("link", { name: "Next" });
	await page.goto("/train?cases=Ua,Ub,H");
	await main.getByRole("link", { name: "Start training" }).click();
	await expect(page).toHaveTitle("Training 1 of 3 · My Cubing Algs");
	await expect(main.getByRole("heading", { name: "Ua" })).toHaveCount(0);
	await reveal.click();
	await expect(main.getByRole("heading", { name: "Ua" })).toBeVisible();
	await next.press("Enter");
	await expect(page).toHaveURL("/train/session?cases=Ua,Ub,H&step=2");
	await expect(reveal).toBeVisible();
	await expect(next).toBeFocused();
	await page.keyboard.press("Enter");
	await expect(page).toHaveTitle("Training 3 of 3 · My Cubing Algs");
	await expect(main.getByRole("progressbar")).toHaveAttribute("value", "3");
	await main.getByRole("link", { name: "Previous" }).click();
	await reveal.click();
	await expect(main.getByRole("heading", { name: "Ub" })).toBeVisible();
	await next.click();
	await main.getByRole("link", { name: "Finish" }).click();
	await expect(page).toHaveURL("/train?cases=Ua,Ub,H");
	await expect(main.getByRole("checkbox", { name: "H", exact: true })).toBeChecked();
});

test("step changes replace history and the session breadcrumb carries the search", async ({
	page,
}) => {
	const main = page.getByRole("main");
	await page.goto("/train?cases=Ua,Ub");
	await main.getByRole("link", { name: "Start training" }).click();
	await main.getByRole("link", { name: "Next" }).click();
	await expect(page).toHaveURL("/train/session?cases=Ua,Ub&step=2");
	const parent = page
		.getByRole("navigation", { name: "Breadcrumbs" })
		.getByRole("link", { name: "Training" });
	await expect(parent).toHaveAttribute("href", "/train?cases=Ua,Ub&step=2");
	await page.goBack();
	await expect(page).toHaveURL("/train?cases=Ua,Ub");
});

test("the diagram switches projections and masks when stepping across sets", async ({ page }) => {
	await page.goto("/train/session?cases=F2L-6-FR,OLL-21,Ua");
	const main = page.getByRole("main");
	const card = main.getByRole("article");
	const stickers = card.locator('[class*="bg-cube-"]');
	const next = main.getByRole("link", { name: "Next" });

	// F2L shows three faces. OLL and PLL show one face plus its adjacent edge strips.
	await expect(card).toHaveAttribute("data-type", "F2L");
	await expect(stickers).toHaveCount(27);
	await expect(card.locator(".bg-cube-white")).toHaveCount(1);
	await next.click();
	await expect(card).toHaveAttribute("data-type", "OLL");
	await expect(stickers).toHaveCount(21);
	await expect(card.locator(".bg-cube-yellow")).toHaveCount(9);
	await expect(card.locator(".bg-cube-blank")).toHaveCount(12);
	await next.click();
	await expect(card).toHaveAttribute("data-type", "PLL");
	await expect(stickers).toHaveCount(21);
	await expect(card.locator(".bg-cube-blank")).toHaveCount(0);
});

test.describe("server rendering", () => {
	test.use({ javaScriptEnabled: false });
	test("shared links render the selection and clamped step without JavaScript", async ({
		page,
	}) => {
		const main = page.getByRole("main");
		await page.goto("/train?cases=Ua,Ub");
		await expect(main.getByRole("checkbox", { name: "Ub", exact: true })).toBeChecked();
		await page.goto("/train/session?cases=missing,Ua,Ub,Ua&step=88");
		await expect(page).toHaveTitle("Training 2 of 2 · My Cubing Algs");
		await expect(main.getByRole("progressbar")).toHaveAttribute("value", "2");
		await expect(main.getByRole("link", { name: "Edit selection" })).toHaveAttribute(
			"href",
			"/train?cases=Ua,Ub",
		);
		await expect(main.getByRole("button", { name: "Reveal solution" })).toBeVisible();
		await page.goto("/train/session?cases=unknown");
		await expect(main.getByRole("link", { name: "Pick cases" })).toBeVisible();
	});
});

test("a shared session opens on the requested case and survives reload", async ({ page }) => {
	const url = "/train/session?cases=Ua,Ub&step=2";
	const main = page.getByRole("main");
	const reveal = main.getByRole("button", { name: "Reveal solution" });
	expect((await page.goto(url))?.status()).toBe(200);
	await expect(page).toHaveTitle("Training 2 of 2 · My Cubing Algs");
	await reveal.click();
	await expect(main.getByRole("heading", { name: "Ub", exact: true })).toBeVisible();
	expect((await page.reload())?.status()).toBe(200);
	await expect(page).toHaveURL(url);
	await expect(main.getByRole("progressbar")).toHaveAttribute("value", "2");
	await expect(reveal).toBeVisible();
});

test("the picker uses catalog order while a shared session keeps the supplied order", async ({
	page,
}) => {
	const main = page.getByRole("main");
	await page.goto("/train?cases=Ub,stale,Ua,Ub");
	await expect(main.getByRole("link", { name: "Start training" })).toHaveAttribute(
		"href",
		"/train/session?cases=Ua,Ub",
	);
	await page.goto("/train/session?cases=Ub,stale,Ua,Ub&step=2extra");
	await expect(page).toHaveTitle("Training 1 of 2 · My Cubing Algs");
	await main.getByRole("button", { name: "Reveal solution" }).click();
	await expect(main.getByRole("heading", { name: "Ub", exact: true })).toBeVisible();
	await expect(main.getByRole("link", { name: "Next" })).toHaveAttribute(
		"href",
		"/train/session?cases=Ub,Ua&step=2",
	);
});
