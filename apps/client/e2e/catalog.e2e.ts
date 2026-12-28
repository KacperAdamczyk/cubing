import { expect, test } from "@playwright/test";

test.afterEach(async ({ page }) => {
	expect(await page.pageErrors()).toEqual([]);
});

test("catalog HTML renders cases without serializing them again for hydration", async ({
	request,
}) => {
	for (const path of ["/3x3", "/3x3/PLL", "/3x3/PLL/Edges-Only", "/3x3/PLL/Edges-Only/Ua"]) {
		const response = await request.get(path);
		expect(response.status(), path).toBe(200);
		const html = await response.text();
		expect(html, path).toContain("<article");
		// This field name identifies serialized case records in the hydration script.
		expect(html, path).not.toContain("defaultAlgorithmId");
	}
});

test("navigates from the cube picker to adjacent cases and back to the subset", async ({
	page,
}) => {
	const main = page.getByRole("main");
	await page.goto("/");
	await main.getByRole("link", { name: /Browse algorithms/ }).click();
	await expect(main.getByRole("article")).toHaveCount(29);
	await main.getByRole("link", { name: "PLL 21" }).click();
	await expect(main.getByRole("article")).toHaveCount(21);
	await main.getByRole("link", { name: "Edges Only 4" }).click();
	await expect(main.getByRole("article")).toHaveCount(4);
	await main.getByRole("link", { name: /^Ua / }).click();
	await expect(page).toHaveTitle("Ua · Edges Only · My Cubing Algs");
	await expect(main.getByRole("img", { name: "Algorithm is good" })).toHaveCount(2);
	await expect(main.getByText("Case 1 of 4 in Edges Only")).toBeVisible();
	await main.getByRole("link", { name: "Next Ub" }).click();
	await expect(page).toHaveTitle("Ub · Edges Only · My Cubing Algs");
	await expect(main.getByText("Case 2 of 4 in Edges Only")).toBeVisible();
	await expect(page.getByRole("navigation", { name: "Breadcrumbs" })).toHaveText(/Edges OnlyUb/);
	await main.getByRole("link", { name: "Edges Only", exact: true }).click();
	await expect(page).toHaveURL("/3x3/PLL/Edges-Only#Ub");
	await expect(main.locator("#Ub")).toBeVisible();
});

test("sidebar search persists across navigation and the theme survives reloads", async ({
	page,
}) => {
	await page.goto("/");
	const sidebar = page.getByRole("complementary");
	const search = sidebar.getByRole("searchbox");
	await search.fill("unknown");
	await expect(sidebar.getByText(/No algs match/)).toBeVisible();
	await search.fill("bruno");
	await sidebar.getByRole("link", { name: "Bruno" }).click();
	await expect(page).toHaveURL("/3x3/OLL/Oriented-Edges/OLL-22");
	await expect(page.getByRole("main").getByRole("heading", { name: "Bruno" })).toBeVisible();
	await expect(search).toHaveValue("bruno");
	await page.locator("label.swap").click();
	await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
	await page.reload();
	await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
	await expect(page.getByLabel("Toggle theme")).toBeChecked();
	await page.locator("label.swap").click();
	await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("mobile drawer closes on navigation and shows the parent link", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto("/");
	await page.locator('[aria-label="Open sidebar"]').click();
	await page.getByRole("complementary").getByRole("link", { name: "F2L 6 FR" }).click();
	await expect(page).toHaveURL("/3x3/F2L/Disconnected-Pairs/F2L-6-FR");
	await expect(page.locator("#app-drawer")).not.toBeChecked();
	await page.getByRole("banner").getByRole("link", { name: "Disconnected Pairs" }).click();
	await expect(page).toHaveURL("/3x3/F2L/Disconnected-Pairs");
});

test("rejects unknown and mismatched catalog paths", async ({ page }) => {
	for (const url of ["/unknown", "/3x3/PLL/Edges-Only/Na"]) {
		const response = await page.goto(url);
		expect(response?.status()).toBe(404);
		await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
	}
});
