import { expect, test } from "@playwright/test";

const routes = ["/", "/projects", "/about", "/contact"];

test("pages render without horizontal overflow or runtime errors", async ({ page }) => {
  const errors: string[] = [];

  page.on("pageerror", (error) => {
    errors.push(error.message);
  });

  page.on("console", (message) => {
    if (message.type() === "error" && /hydrat/i.test(message.text())) {
      errors.push(message.text());
    }
  });

  for (const route of routes) {
    await page.goto(route);

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    const hasOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth + 1;
    });

    expect(hasOverflow, `Horizontal overflow on ${route}`).toBe(false);
  }

  expect(errors).toEqual([]);
});
