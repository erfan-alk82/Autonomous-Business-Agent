const SECOND = 1_000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const relativeFormatter = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
const dateTimeFormatter = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" });

/** "3 minutes ago", "yesterday"; precise enough for activity, not for audits. */
export function formatRelative(iso: string, now: number = Date.now()): string {
  const diff = Date.parse(iso) - now;
  const abs = Math.abs(diff);
  if (abs < MINUTE) return "just now";
  if (abs < HOUR) return relativeFormatter.format(Math.round(diff / MINUTE), "minute");
  if (abs < DAY) return relativeFormatter.format(Math.round(diff / HOUR), "hour");
  return relativeFormatter.format(Math.round(diff / DAY), "day");
}

/** Exact local date and time, for tooltips and audit trails. */
export function formatDateTime(iso: string): string {
  return dateTimeFormatter.format(new Date(iso));
}

/** Remaining time as "m:ss"; never negative. */
export function formatCountdown(msRemaining: number): string {
  const totalSeconds = Math.max(0, Math.ceil(msRemaining / SECOND));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

/** "1 customer", "38 customers"; label is already plural. */
export function formatCount(count: number, pluralLabel: string): string {
  const singular = pluralLabel.endsWith("s") ? pluralLabel.slice(0, -1) : pluralLabel;
  return `${count.toLocaleString("en")} ${count === 1 ? singular : pluralLabel}`;
}
