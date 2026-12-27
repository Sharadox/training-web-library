import { dayDate } from "@sharadox/training-web-library/day-date";
import { dayNumber } from "@sharadox/training-web-library/day-number";
import { dayPlan } from "@sharadox/training-web-library/day-plan";
import type { Program } from "@sharadox/training-web-library/program/type";
import type { TrainingDay } from "@sharadox/training-web-library/training-record/type";

/**
 * The streak: how many training days in a row, back from `today`, had every planned session done. Days without a
 * planned session (rest days) neither count nor break it, and today doesn't break it while it isn't done yet (it
 * counts once it is). Dates are `yyyy-mm-dd`; `today` is the person's local date.
 *
 * @example
 * streak(days, program, "2026-12-28", "2027-01-08"); // 2
 */
export function streak(days: readonly TrainingDay[], program: Program, startDate: string, today: string): number {
  const byDate = new Map(days.map((day) => [day.date, day]));
  let count = 0;
  for (let day = dayNumber(today); day >= dayNumber(startDate); day -= 1) {
    const date = dayDate(day);
    const plan = dayPlan(program, startDate, date, byDate);
    if (plan.length === 0) continue;
    if (plan.every(({ done }) => done)) count += 1;
    else if (date !== today) break;
  }
  return count;
}
