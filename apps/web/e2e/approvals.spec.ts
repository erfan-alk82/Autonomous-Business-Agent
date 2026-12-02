import { expect, test } from "@playwright/test";

test.describe("approval queue", () => {
  test("approving requires a confirmation that names the consequence", async ({ page }) => {
    await page.goto("/app/approvals");
    const card = page.getByRole("article", { name: "Send re-engagement emails" });

    await card.getByRole("button", { name: "Approve…" }).click();

    const dialog = page.getByRole("dialog", { name: "Send re-engagement emails?" });
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText("This affects 38 customers");
    await expect(dialog).toContainText("Emails cannot be recalled once sent");
    // The safe option has focus, so Enter does not approve by accident.
    await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused();

    await dialog.getByRole("button", { name: "Approve and run" }).click();

    await expect(page.getByRole("status").filter({ hasText: "Approved: Send re-engagement emails" })).toBeVisible();
    await expect(card).toBeHidden();
  });

  test("Escape closes the confirmation without approving", async ({ page }) => {
    await page.goto("/app/approvals");
    const card = page.getByRole("article", { name: "Send re-engagement emails" });

    await card.getByRole("button", { name: "Approve…" }).click();
    await page.keyboard.press("Escape");

    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(card.getByRole("button", { name: "Approve…" })).toBeFocused();
  });

  test("a rejection can be undone from the notification", async ({ page }) => {
    await page.goto("/app/approvals");
    const card = page.getByRole("article", { name: "Update CRM status to churned" });

    await card.getByRole("button", { name: "Reject" }).click();
    await expect(card).toBeHidden();
    await page.getByRole("button", { name: "Undo" }).click();

    await expect(page.getByRole("article", { name: "Update CRM status to churned" })).toBeVisible();
  });
});
