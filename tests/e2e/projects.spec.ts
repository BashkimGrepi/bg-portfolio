import { expect, test } from "@playwright/test";

test("opens a project case study", async ({ page }) => {
  await page.goto("/projects");

  const projectLink = page.locator("main").locator('a[href^="/projects/"]').first();

  const href = await projectLink.getAttribute("href");

  expect(href).toBeTruthy();

  await projectLink.click();

  await expect(page).toHaveURL(new RegExp(`${href}/?$`));

  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("handles an unknown project", async ({ page }) => {
  await page.goto("/projects/non-existent-project");

  await expect(
    page.getByRole("heading", {
      name: "Lost in the code.",
    }),
  ).toBeVisible();

  await page.getByRole("link", { name: "Return home" }).click();

  await expect(page).toHaveURL(/\/$/);
});
