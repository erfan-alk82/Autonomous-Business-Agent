import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { navigationMock, renderWithProviders } from "@/test/test-utils";
import { ReportDetailView } from "./report-detail-view";
import { ReportsView } from "./reports-view";

vi.mock("next/navigation", () => navigationMock());

describe("ReportsView", () => {
  it("lists reports with a summary of their contents", async () => {
    renderWithProviders(<ReportsView />);

    const card = await screen.findByRole("link", { name: /Q3 regional revenue analysis/ });
    expect(card).toHaveAttribute("href", "/app/reports/rep-311");
    expect(card).toHaveTextContent("2 findings · 2 recommendations");
  });
});

describe("ReportDetailView", () => {
  it("shows key figures with their direction in words, findings with evidence, and next steps", async () => {
    renderWithProviders(<ReportDetailView id="rep-311" />);

    expect(await screen.findByRole("heading", { name: "Q3 regional revenue analysis" })).toBeInTheDocument();
    expect(screen.getByText("$2.84M")).toBeInTheDocument();
    expect(screen.getByText(/down/, { selector: ".sr-only" })).toBeInTheDocument();
    expect(screen.getByText(/orders where region = West/)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Recommended next steps" })).toBeInTheDocument();
  });

  it("shows a not-found state for an unknown report", async () => {
    renderWithProviders(<ReportDetailView id="rep-missing" />);

    expect(await screen.findByRole("heading", { name: "Not found" })).toBeInTheDocument();
  });
});
