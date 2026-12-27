import { dayNumber } from "@sharadox/training-web-library/day-number";
import { dayWeekday } from "@sharadox/training-web-library/day-weekday";

/**
 * The program week of a date, counted from 1: week 1 is the Monday-to-Sunday week holding the start date, so a
 * program started on a Thursday moves to week 2 on the next Monday. Dates in earlier weeks give 0 or less. Dates are
 * `yyyy-mm-dd`, read without a time zone.
 *
 * @example
 * programWeek("2026-12-28", "2027-01-04"); // 2
 */
export function programWeek(startDate: string, date: string): number {
  const monday = (value: string) => dayNumber(value) - dayWeekday(value) + 1;
  return (monday(date) - monday(startDate)) / 7 + 1;
}
