import type { Session } from "@sharadox/training-web-library/program/type";
import type { SessionProgress, SetCount } from "@sharadox/training-web-library/session-progress/type";
import { sessionSets } from "@sharadox/training-web-library/session-set";
import type { SessionRecord } from "@sharadox/training-web-library/training-record/type";

/**
 * How many of a session's sets are done in a phase, overall, per exercise and per block: the checklist's counters.
 * Sets recorded beyond the plan don't count.
 *
 * @example
 * const { done, total } = sessionProgress(session, record, phase); // 5 of 14
 */
export function sessionProgress(
  session: Session,
  record: SessionRecord | undefined,
  phase: { identifier: string },
): SessionProgress {
  const exercise: Record<string, SetCount> = {};
  const block: Record<string, SetCount> = {};
  const overall = { done: 0, total: 0 };
  for (const set of sessionSets(session, record, phase)) {
    const done = set.record?.done ? 1 : 0;
    for (const count of [
      overall,
      (exercise[set.exercise] ??= { done: 0, total: 0 }),
      (block[set.block] ??= { done: 0, total: 0 }),
    ]) {
      count.done += done;
      count.total += 1;
    }
  }
  return { ...overall, exercise, block };
}

/**
 * Whether a session is done: marked done as a whole, or every one of its sets done (a session without sets is done
 * only when marked).
 *
 * @example
 * isSessionDone(session, day.sessions[session.identifier], phase);
 */
export function isSessionDone(
  session: Session,
  record: SessionRecord | undefined,
  phase: { identifier: string },
): boolean {
  if (record?.done) return true;
  const { done, total } = sessionProgress(session, record, phase);
  return total > 0 && done === total;
}
