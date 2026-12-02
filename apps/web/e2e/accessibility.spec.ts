import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = [
  { path: "/", ready: "Agents that do the work." },
  { path: "/app", ready: "Send re-engagement emails" },
  { path: "/app/approvals", ready: "Why the agent proposes this" },
  { path: "/app/workflows", ready: "Weekly pipeline summary" },
  { path: "/app/workflows/wf-1042", ready: "Paused for your approval" },
  { path: "/app/tasks/new", ready: "What happens next" },
  { path: "/app/reports/rep-311", ready: "Recommended next steps" },
] as const;

for (const { path, ready } of PAGES) {
  test(`${path} has no serious or critical accessibility violations`, async ({ page }) => {
    // Scan the settled page: mid-animation opacity would distort contrast measurements.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await expect(page.getByText(ready).first()).toBeVisible();

    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    const blocking = results.violations.filter((violation) => ["serious", "critical"].includes(violation.impact ?? ""));

    // Name the offending elements so a failure is actionable without a re-run.
    const report = blocking.map(
      (violation) =>
        `${violation.id}: ${violation.help} -> ${violation.nodes
          .slice(0, 5)
          .map((node) => `${node.target.join(" ")} (${node.any[0]?.message ?? ""})`)
          .join(" | ")}`,
    );
    expect(report).toEqual([]);
  });

  test(`${path} never scrolls horizontally`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByText(ready).first()).toBeVisible();

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
