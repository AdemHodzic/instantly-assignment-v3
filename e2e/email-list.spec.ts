import { test, expect } from "@playwright/test";
import { threads } from "../database/seed";

test("Shows the email list in the inbox", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("email-list")).toBeVisible();
  await expect(
    page.locator(`data-testid=email-card-${threads[0].id}`)
  ).toBeVisible();
  await expect(
    page.locator(`data-testid=email-card-${threads[1].id}`)
  ).toBeVisible();
  await expect(
    page.locator(`data-testid=email-card-${threads[3].id}`)
  ).toBeVisible();
  await expect(
    page.locator(`data-testid=email-card-${threads[4].id}`)
  ).toBeVisible();
});

test("Displays the email content truncated to 30 characters", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByTestId("email-list")).toBeVisible();
  await expect(
    page.getByText(threads[0].content?.substring(0, 30) + "...")
  ).toBeVisible();
  await expect(
    page.getByText(threads[1].content?.substring(0, 30) + "...")
  ).toBeVisible();
  await expect(
    page.getByText(threads[3].content?.substring(0, 30) + "...")
  ).toBeVisible();
  await expect(
    page.getByText(threads[4].content?.substring(0, 30) + "...")
  ).toBeVisible();
});
