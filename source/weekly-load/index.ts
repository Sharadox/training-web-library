import { isoWeek } from "@sharadox/training-web-library/iso-week";
import type { Program } from "@sharadox/training-web-library/program/type";
import type { TrainingDay } from "@sharadox/training-web-library/training-record/type";
import type { WeekLoad } from "@sharadox/training-web-library/weekly-load/type";

/**
 * The training load of each ISO week by the session-RPE method (Foster and others, 2001): each session's effort
 * (1–10, as rated after it) × its minutes (the program's estimate), added up. Only rated sessions the program knows
 * count. A load that jumps from one week to the next is a reason to ease off.
 *
 * @example
 * weeklyLoad(days, program); // [{ week: "2026-W53", sessions: 3, load: 720 }, …]
 */
export function weeklyLoad(days: readonly TrainingDay[], program: Program): WeekLoad[] {
  const minutes = new Map(
    program.week.flatMap((day) => day.sessions).map((session) => [session.identifier, session.minutes]),
  );
  const weeks = new Map<string, WeekLoad>();
  for (const day of days) {
    for (const [identifier, record] of Object.entries(day.sessions)) {
      const length = minutes.get(identifier);
      if (record.effort === undefined || length === undefined) continue;
      const week = isoWeek(day.date);
      const total = weeks.get(week) ?? { week, sessions: 0, load: 0 };
      total.sessions += 1;
      total.load += record.effort * length;
      weeks.set(week, total);
    }
  }
  return [...weeks.values()].sort((a, b) => a.week.localeCompare(b.week));
}
