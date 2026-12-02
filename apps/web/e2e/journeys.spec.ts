import { expect, test } from "@playwright/test";

test("the landing page leads into the product preview", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Agents that do the work.");
  await page.getByRole("link", { name: "Explore the product preview" }).click();

  await expect(page).toHaveURL(/\/app$/);
  await expect(page.getByRole("heading", { name: "Overview" })).toBeVisible();
});

test("a submitted task is planned, runs safe steps, and pauses for approval", async ({ page }) => {
  await page.goto("/app/tasks/new");

  await page.getByRole("button", { name: "Submit task" }).click();
  await expect(page.getByText(/at least 20 characters/)).toBeVisible();
  await expect(page.getByRole("textbox", { name: "What should the agent do?" })).toBeFocused();

  await page
    .getByRole("textbox", { name: "What should the agent do?" })
    .fill("Find customers whose order volume dropped by more than 30% this quarter");
  await page.getByRole("button", { name: "Submit task" }).click();

  await expect(page).toHaveURL(/\/app\/workflows\/wf-\d+$/);
  await expect(page.getByText("Paused for your approval")).toBeVisible({ timeout: 20_000 });
  await expect(page.getByText("Email the summary to the sales team").first()).toBeVisible();
});

test("unknown pages show a helpful 404", async ({ page }) => {
  const response = await page.goto("/does-not-exist");

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "This page doesn't exist" })).toBeVisible();
});

test("security headers are sent", async ({ request }) => {
  const response = await request.get("/");
  const headers = response.headers();

  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-powered-by"]).toBeUndefined();
});
