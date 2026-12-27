import { isoWeek } from "@sharadox/training-web-library/iso-week";
import type { WeekRuns } from "@sharadox/training-web-library/run-totals/type";
import type { TrainingDay } from "@sharadox/training-web-library/training-record/type";

/**
 * The runs of each ISO week (`yyyy-Www`), oldest first, only weeks with runs: their count, distance, time, time
 * walked, and average pace in seconds per kilometer (the whole time over the whole distance).
 *
 * @example
 * runTotals(days)[0]; // { week: "2026-W53", runs: 2, meters: 5000, seconds: 2100, walkSeconds: 300, pace: 420 }
 */
export function runTotals(days: readonly TrainingDay[]): WeekRuns[] {
  const weeks = new Map<string, WeekRuns>();
  for (const day of days) {
    for (const run of day.runs) {
      const week = isoWeek(day.date);
      const total = weeks.get(week) ?? { week, runs: 0, meters: 0, seconds: 0, walkSeconds: 0, pace: null };
      total.runs += 1;
      total.meters += run.meters;
      total.seconds += run.seconds;
      total.walkSeconds += run.walkSeconds ?? 0;
      total.pace = total.meters > 0 ? (total.seconds / total.meters) * 1000 : null;
      weeks.set(week, total);
    }
  }
  return [...weeks.values()].sort((a, b) => a.week.localeCompare(b.week));
}
