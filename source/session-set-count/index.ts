import type { Session } from "@sharadox/training-web-library/program/type";
import { sessionSets } from "@sharadox/training-web-library/session-set";

/**
 * How many sets a session has in a phase (every block, every prescription; a circuit's rounds count as sets).
 *
 * @example
 * sessionSetCount(session, programPhase(program, 1)); // 14
 */
export function sessionSetCount(session: Session, phase: { identifier: string }): number {
  return sessionSets(session, undefined, phase).length;
}
