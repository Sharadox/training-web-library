import { dayNumber } from "@sharadox/training-web-library/day-number";

/**
 * The weekday of a `yyyy-mm-dd` date: 1 Monday … 7 Sunday (ISO 8601), the numbering of `ProgramDay.weekday`.
 *
 * @example
 * dayWeekday("2026-12-28"); // 1 (a Monday)
 */
export function dayWeekday(date: string): 1 | 2 | 3 | 4 | 5 | 6 | 7 {
  // 1970-01-01 was a Thursday (4).
  return (((((dayNumber(date) + 3) % 7) + 7) % 7) + 1) as 1 | 2 | 3 | 4 | 5 | 6 | 7;
}
