import { test, expect } from "@playwright/test";
import { threads } from "../database/seed";

test("Displays full email content when clicking on an email", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByTestId("email-list")).toBeVisible();
  await expect(
    page.locator(`data-testid=email-card-${threads[0].id}`)
  ).toBeVisible();
  await page.locator(`data-testid=email-card-${threads[0].id}`).click();
  await expect(page.getByText(threads[0].content || "")).toBeVisible();
});
