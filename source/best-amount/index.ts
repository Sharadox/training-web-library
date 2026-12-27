import type { DateAmount } from "@sharadox/training-web-library/best-amount/type";
import { programPhase } from "@sharadox/training-web-library/program-phase";
import { programWeek } from "@sharadox/training-web-library/program-week";
import type { Program } from "@sharadox/training-web-library/program/type";
import { sessionSets } from "@sharadox/training-web-library/session-set";
import type { TrainingDay } from "@sharadox/training-web-library/training-record/type";

/**
 * The progression of an exercise: on each date it was done, the most done in one set, oldest first, with the new
 * bests marked. A done set counts what was typed, else what was planned (the low end of a range: the plan's
 * promise). Sessions are found by identifier anywhere in the program's week, so a session moved to another day
 * still counts; sessions the program doesn't know are left out.
 *
 * @example
 * bestAmount(days, program, "2026-12-28", "push-up"); // [{ date: "2026-12-28", amount: 12, best: true }, …]
 */
export function bestAmount(
  days: readonly TrainingDay[],
  program: Program,
  startDate: string,
  exercise: string,
): DateAmount[] {
  const sessions = new Map(program.week.flatMap((day) => day.sessions).map((session) => [session.identifier, session]));
  const amounts: Omit<DateAmount, "best">[] = [];
  for (const day of days) {
    const phase = programPhase(program, programWeek(startDate, day.date));
    let most: number | undefined;
    for (const [identifier, record] of Object.entries(day.sessions)) {
      const session = sessions.get(identifier);
      if (!session) continue;
      for (const set of sessionSets(session, record, phase)) {
        if (set.exercise !== exercise || !set.record?.done) continue;
        const planned = typeof set.dose.amount === "number" ? set.dose.amount : set.dose.amount[0];
        most = Math.max(most ?? 0, set.record.amount ?? planned);
      }
    }
    if (most !== undefined) amounts.push({ date: day.date, amount: most });
  }
  let best = -Infinity;
  return amounts
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((entry) => {
      const isBest = entry.amount > best;
      best = Math.max(best, entry.amount);
      return { ...entry, best: isBest };
    });
}
