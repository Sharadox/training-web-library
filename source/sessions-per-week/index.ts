import { dayDate } from "@sharadox/training-web-library/day-date";
import { dayNumber } from "@sharadox/training-web-library/day-number";
import { dayPlan } from "@sharadox/training-web-library/day-plan";
import { dayWeekday } from "@sharadox/training-web-library/day-weekday";
import { isoWeek } from "@sharadox/training-web-library/iso-week";
import type { Program } from "@sharadox/training-web-library/program/type";
import type { WeekSessions } from "@sharadox/training-web-library/sessions-per-week/type";
import type { TrainingDay } from "@sharadox/training-web-library/training-record/type";

/**
 * The planned sessions of each ISO week (`yyyy-Www`), from the start date's week to today's, and how many of them
 * were done. The whole week counts as planned (today's week shows "3 of 6" while it goes on); rest sessions and
 * extra sessions on other days are left out.
 *
 * @example
 * sessionsPerWeek(days, program, "2026-12-28", "2027-01-05"); // [{ week: "2026-W53", done: 4, planned: 4 }, …]
 */
export function sessionsPerWeek(
  days: readonly TrainingDay[],
  program: Program,
  startDate: string,
  today: string,
): WeekSessions[] {
  const byDate = new Map(days.map((day) => [day.date, day]));
  const weeks: WeekSessions[] = [];
  const first = dayNumber(startDate);
  const last = dayNumber(today) - dayWeekday(today) + 7;
  for (let day = first; day <= last; day += 1) {
    const date = dayDate(day);
    const week = isoWeek(date);
    if (weeks.at(-1)?.week !== week) weeks.push({ week, done: 0, planned: 0 });
    const counts = weeks.at(-1) as WeekSessions;
    for (const { done } of dayPlan(program, startDate, date, byDate)) {
      counts.planned += 1;
      counts.done += done ? 1 : 0;
    }
  }
  return weeks;
}
