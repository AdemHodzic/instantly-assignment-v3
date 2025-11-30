import { test, expect } from "@playwright/test";
import { threads } from "../database/seed";

test("The search feature works as expected", async ({ page }) => {
  const thread = threads[0];

  await page.goto("/");
  await expect(page.getByTestId("email-list")).toBeVisible();
  await page.getByPlaceholder("Search emails...").fill(thread.content!);

  // Expect email list to contain only the thread with the subject
  const childCount = await page
    .getByTestId("email-list")
    .locator("> *")
    .count();
  expect(childCount).toBe(1);
  await expect(
    page.locator(`data-testid=email-card-${thread?.id}`)
  ).toBeVisible();
});

test("The search feature is debounced and works as expected", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByTestId("email-list")).toBeVisible();

  // Get initial count of email cards
  const initialCount = await page.getByTestId(/email-card-/).count();
  expect(initialCount).toBeGreaterThan(0); // Make sure we have emails

  // Type in the search box
  const searchInput = page.getByPlaceholder("Search emails...");
  await searchInput.fill("New Project Proposal");

  // Immediately check that the count hasn't changed (debounce is working)
  // Wait a small amount to ensure the input was processed, but less than 1 second
  await page.waitForTimeout(100); // 100ms - well under the 1 second debounce

  const countAfterTyping = await page.getByTestId(/email-card-/).count();
  expect(countAfterTyping).toBe(initialCount); // Should still be the same

  // Wait for the debounce period (1 second)
  await page.waitForTimeout(1000);

  // Now check that the results have updated
  const countAfterDebounce = await page.getByTestId(/email-card-/).count();
  expect(countAfterDebounce).not.toBe(initialCount); // Should have changed

  // Verify the URL was updated with the search param
  await expect(page).toHaveURL(/.*search=.*/);
});
