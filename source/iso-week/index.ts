import { dayDate } from "@sharadox/training-web-library/day-date";
import { dayNumber } from "@sharadox/training-web-library/day-number";
import { dayWeekday } from "@sharadox/training-web-library/day-weekday";

/**
 * The ISO 8601 week a `yyyy-mm-dd` date belongs to, as `yyyy-Www`: weeks start on Monday, and week 1 is the one
 * holding the year's first Thursday, so the days around New Year can belong to the neighboring year.
 *
 * @example
 * isoWeek("2027-01-03"); // "2026-W53"
 */
export function isoWeek(date: string): string {
  const thursday = dayNumber(date) - dayWeekday(date) + 4;
  const year = dayDate(thursday).slice(0, 4);
  const week = Math.floor((thursday - dayNumber(`${year}-01-01`)) / 7) + 1;
  return `${year}-W${String(week).padStart(2, "0")}`;
}
