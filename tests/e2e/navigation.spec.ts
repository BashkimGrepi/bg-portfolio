import { expect, test } from "@playwright/test";

const pages = [
  {
    path: "/",
    heading: "Building software. Solving problems.",
  },
  {
    path: "/projects",
    heading: "Engineering in practice.",
  },
  {
    path: "/about",
    heading: "The developer behind the code.",
  },
  {
    path: "/contact",
    heading: "Let's connect.",
  },
];

for (const { path, heading } of pages) {
  test(`renders ${path}`, async ({ page }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(200);

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: heading,
      }),
    ).toBeVisible();
  });
}

test("navigates from homepage to projects", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("link", { name: "Explore my work" }).click();

  await expect(page).toHaveURL(/\/projects\/?$/);
});
