import { doseFor } from "@sharadox/training-web-library/dose-for";
import type { Session } from "@sharadox/training-web-library/program/type";
import type { SessionSet } from "@sharadox/training-web-library/session-set/type";
import type { SessionRecord } from "@sharadox/training-web-library/training-record/type";

/**
 * Every set of a session in a phase, in the order they are done (block by block, prescription by prescription),
 * each with its dose and its record. A record keeps one list of sets per exercise, so an exercise that appears
 * twice (a few push-ups in the warm-up, then the main sets) takes its first appearance's sets first.
 *
 * @example
 * sessionSets(session, record, programPhase(program, week)).filter((set) => set.record?.done).length;
 */
export function sessionSets(
  session: Session,
  record: SessionRecord | undefined,
  phase: { identifier: string },
): readonly SessionSet[] {
  const used: Record<string, number> = {};
  return session.blocks.flatMap((block) =>
    block.items.flatMap((prescription) => {
      const dose = doseFor(prescription, phase);
      const { exercise } = prescription;
      return Array.from({ length: dose.sets }, () => {
        const index = used[exercise] ?? 0;
        used[exercise] = index + 1;
        const set = record?.sets[exercise]?.[index];
        return { block: block.identifier, exercise, index, dose, ...(set ? { record: set } : {}) };
      });
    }),
  );
}
