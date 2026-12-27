import { expect, test } from "@playwright/test";

test("switches between terminal commands", async ({ page }) => {
  await page.goto("/");

  const commands = ["skills", "projects", "education", "contact", "help", "whoami"];

  const output = page.getByLabel("Terminal output", {
    exact: true,
  });

  for (const command of commands) {
    const button = page.getByRole("button", {
      name: command,
      exact: true,
    });

    await button.click();

    await expect(button).toHaveAttribute("aria-pressed", "true");

    await expect(output).toContainText(command);
  }
});

test("clears terminal output", async ({ page }) => {
  await page.goto("/");

  const clearButton = page.getByRole("button", {
    name: "clear",
    exact: true,
  });

  await clearButton.click();

  await expect(clearButton).toHaveAttribute("aria-pressed", "true");

  await expect(page.getByLabel("Terminal output", { exact: true })).not.toContainText("whoami");
});
