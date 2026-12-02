import { describe, expect, it } from "vitest";
import { formatCount, formatCountdown, formatRelative } from "./format";

const NOW = Date.parse("2026-12-02T12:00:00Z");
const minutesAgo = (minutes: number) => new Date(NOW - minutes * 60_000).toISOString();

describe("formatRelative", () => {
  it("returns 'just now' for times under a minute away", () => {
    expect(formatRelative(new Date(NOW - 30_000).toISOString(), NOW)).toBe("just now");
  });

  it("uses minutes, hours and days as the distance grows", () => {
    expect(formatRelative(minutesAgo(5), NOW)).toBe("5 minutes ago");
    expect(formatRelative(minutesAgo(180), NOW)).toBe("3 hours ago");
    expect(formatRelative(minutesAgo(60 * 24), NOW)).toBe("yesterday");
  });
});

describe("formatCountdown", () => {
  it("formats remaining time as m:ss", () => {
    expect(formatCountdown(12 * 60_000 + 4_000)).toBe("12:04");
  });

  it("rounds partial seconds up so the last second is still shown", () => {
    expect(formatCountdown(500)).toBe("0:01");
  });

  it("never goes negative", () => {
    expect(formatCountdown(-5_000)).toBe("0:00");
  });
});

describe("formatCount", () => {
  it("uses the singular label for exactly one item", () => {
    expect(formatCount(1, "customers")).toBe("1 customer");
  });

  it("keeps the plural label and groups thousands", () => {
    expect(formatCount(1206, "customers")).toBe("1,206 customers");
  });
});
