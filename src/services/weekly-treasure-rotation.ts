export const WEEKLY_TREASURE_ROTATION_MS = 10 * 60 * 1000;

export function weeklyTreasureSlot(now = Date.now()): number {
  return Math.floor(now / WEEKLY_TREASURE_ROTATION_MS);
}

export function currentWeekStart(now = new Date()): string {
  const offset = (now.getUTCDay() + 6) % 7;
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - offset)).toISOString().slice(0, 10);
}
