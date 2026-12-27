import { dayNumber } from "@sharadox/training-web-library/day-number";
import { dayWeekday } from "@sharadox/training-web-library/day-weekday";
import type { Program, Session } from "@sharadox/training-web-library/program/type";

/**
 * The sessions planned for a date (`yyyy-mm-dd`): those of its weekday in the program's week, in order; none before
 * the start date or on a weekday the program leaves empty. Rest sessions (`kind: "rest"`) are included.
 *
 * @example
 * sessionsOn(program, "2026-12-28", "2026-12-28").map(({ title }) => title.en); // ["Push A", "Run A"]
 */
export function sessionsOn<Locale extends string>(
  program: Program<Locale>,
  date: string,
  startDate: string,
): readonly Session<Locale>[] {
  if (dayNumber(date) < dayNumber(startDate)) return [];
  const weekday = dayWeekday(date);
  return program.week.find((day) => day.weekday === weekday)?.sessions ?? [];
}
