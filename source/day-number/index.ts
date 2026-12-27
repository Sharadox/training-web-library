/** Milliseconds in one day. */
const DAY = 86_400_000;

/**
 * The number of days from 1970-01-01 to a `yyyy-mm-dd` date, counted on the calendar alone (no clock, no time zone),
 * so every date sum in the library is the same wherever it runs.
 *
 * @throws When the text isn't a real `yyyy-mm-dd` date.
 * @example
 * dayNumber("1970-01-02"); // 1
 */
export function dayNumber(date: string): number {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (match) {
    const [, year, month, day] = match.map(Number) as [number, number, number, number];
    const time = Date.UTC(year, month - 1, day);
    if (new Date(time).toISOString().startsWith(date)) return time / DAY;
  }
  throw new Error(`"${date}" is not a yyyy-mm-dd date.`);
}
