import { dayDate } from "@sharadox/training-web-library/day-date";
import { dayNumber } from "@sharadox/training-web-library/day-number";
import { dayPlan } from "@sharadox/training-web-library/day-plan";
import type { Program } from "@sharadox/training-web-library/program/type";
import type { TrainingDay } from "@sharadox/training-web-library/training-record/type";

/**
 * The share (0–1) of planned sessions done, from the start date to today. Today's sessions count only once done,
 * so the rate doesn't drop in the morning; null while nothing could have been done yet.
 *
 * @example
 * completionRate(days, program, "2026-12-28", "2027-01-08"); // 0.875
 */
export function completionRate(
  days: readonly TrainingDay[],
  program: Program,
  startDate: string,
  today: string,
): number | null {
  const byDate = new Map(days.map((day) => [day.date, day]));
  let planned = 0;
  let done = 0;
  for (let day = dayNumber(startDate); day <= dayNumber(today); day += 1) {
    const date = dayDate(day);
    for (const session of dayPlan(program, startDate, date, byDate)) {
      if (date === today && !session.done) continue;
      planned += 1;
      done += session.done ? 1 : 0;
    }
  }
  return planned === 0 ? null : done / planned;
}
