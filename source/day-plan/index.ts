import type { PlannedSession } from "@sharadox/training-web-library/day-plan/type";
import { programPhase } from "@sharadox/training-web-library/program-phase";
import { programWeek } from "@sharadox/training-web-library/program-week";
import type { Program } from "@sharadox/training-web-library/program/type";
import { isSessionDone } from "@sharadox/training-web-library/session-progress";
import { sessionsOn } from "@sharadox/training-web-library/sessions-on";
import type { TrainingDay } from "@sharadox/training-web-library/training-record/type";

/**
 * The sessions a date plans (rest sessions left out: there is nothing to check off) and whether each was done
 * (marked done, or every set done in that week's phase). The base of the training statistics.
 *
 * @example
 * const byDate = new Map(days.map((day) => [day.date, day]));
 * dayPlan(program, startDate, "2027-01-04", byDate).every(({ done }) => done);
 */
export function dayPlan(
  program: Program,
  startDate: string,
  date: string,
  byDate: ReadonlyMap<string, TrainingDay>,
): PlannedSession[] {
  const sessions = sessionsOn(program, date, startDate).filter((session) => session.kind !== "rest");
  if (sessions.length === 0) return [];
  const phase = programPhase(program, programWeek(startDate, date));
  const day = byDate.get(date);
  return sessions.map((session) => ({
    session,
    done: isSessionDone(session, day?.sessions[session.identifier], phase),
  }));
}
