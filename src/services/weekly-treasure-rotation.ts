export const WEEKLY_TREASURE_ROTATION_MS = 10 * 60 * 1000;

export function weeklyTreasureSlot(now = Date.now()): number {
  return Math.floor(now / WEEKLY_TREASURE_ROTATION_MS);
}

export function currentWeekStart(now = new Date()): string {
  const offset = (now.getUTCDay() + 6) % 7;
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - offset)).toISOString().slice(0, 10);
}

const treasureDateFormatter = new Intl.DateTimeFormat("fr-CD", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function formatTreasureDate(value: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(date.getTime()) ? value : treasureDateFormatter.format(date);
}
