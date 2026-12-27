/**
 * The `yyyy-mm-dd` date of a day number (days from 1970-01-01, see `dayNumber`).
 *
 * @example
 * dayDate(1); // "1970-01-02"
 */
export function dayDate(day: number): string {
  return new Date(day * 86_400_000).toISOString().slice(0, 10);
}
