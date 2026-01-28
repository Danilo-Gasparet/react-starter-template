import { expect, test } from "@playwright/test";

test("has title", async ({ page }) => {
	await page.goto("/");
	await expect(page).toHaveTitle(/React Starter/);
});

test("renders React app", async ({ page }) => {
	await page.goto("/");
	await expect(page.locator("h1")).toBeVisible();
});
