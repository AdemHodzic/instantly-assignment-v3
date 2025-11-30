import { test, expect } from "@playwright/test";

test("Creates a new email", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByTestId("compose-new-email-button")).toBeVisible();
  await page.getByTestId("compose-new-email-button").click();

  await expect(page.getByTestId("compose-new-email-dialog")).toBeVisible();
  await page.getByPlaceholder("To").fill("test@test.com");
  await page.getByPlaceholder("Subject").fill("Test Subject");
  await page.getByPlaceholder("Content").fill("Test Content");
  await page.getByRole("button", { name: "Send Email" }).click();

  await expect(page.getByTestId("email-list")).toBeVisible();
  await expect(page.getByText("Test Subject")).toBeVisible();
  await expect(page.getByText("Test Content")).toBeVisible();
});

test("Creates a new email with CC and BCC", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByTestId("compose-new-email-button")).toBeVisible();
  await page.getByTestId("compose-new-email-button").click();

  await expect(page.getByTestId("compose-new-email-dialog")).toBeVisible();
  await page.getByPlaceholder("To").fill("test@test.com");

  await expect(page.getByPlaceholder("Cc")).not.toBeVisible();
  await page.getByTestId("cc-button").click();
  await expect(page.getByPlaceholder("Cc")).toBeVisible();
  await page.getByPlaceholder("Cc").fill("test1cc@test.com");
  await page.getByPlaceholder("Cc").press("Enter");
  await expect(page.locator(".cc-chip")).toHaveCount(1);
  await page.getByPlaceholder("Cc").fill("test2cc@test.com");
  await page.getByPlaceholder("Cc").press("Enter");
  await expect(page.locator(".cc-chip")).toHaveCount(2);

  await expect(page.getByPlaceholder("Bcc")).not.toBeVisible();
  await page.getByTestId("bcc-button").click();
  await expect(page.getByPlaceholder("Bcc")).toBeVisible();
  await page.getByPlaceholder("Bcc").fill("test1bcc@test.com");
  await page.getByPlaceholder("Bcc").press("Enter");
  await expect(page.locator(".bcc-chip")).toHaveCount(1);
  await page.getByPlaceholder("Bcc").fill("test2bcc@test.com");
  await page.getByPlaceholder("Bcc").press("Enter");
  await expect(page.locator(".bcc-chip")).toHaveCount(2);

  await page.getByPlaceholder("Subject").fill("Test Subject");
  await page.getByPlaceholder("Content").fill("Test Content");
  await page.getByRole("button", { name: "Send Email" }).click();

  await expect(page.getByTestId("email-list")).toBeVisible();
  await expect(page.getByText("Test Subject")).toBeVisible();
  await expect(page.getByText("Test Content")).toBeVisible();
});
