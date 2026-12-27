import { expect, test } from "@playwright/test";

test("navigates between featured projects", async ({ page }) => {
  await page.setViewportSize({
    width: 390,
    height: 844,
  });

  await page.goto("/");

  const carousel = page.getByRole("region", {
    name: "Featured projects",
    exact: true,
  });

  const previousButton = carousel.getByRole("button", {
    name: "Previous projects",
  });

  const nextButton = carousel.getByRole("button", {
    name: "Next projects",
  });

  await expect(previousButton).toBeDisabled();
  await expect(nextButton).toBeEnabled();

  await nextButton.click();

  await expect(
    carousel.getByRole("button", {
      name: "Go to carousel position 2",
    }),
  ).toHaveAttribute("aria-current", "true");

  await previousButton.click();

  await expect(previousButton).toBeDisabled();
});
