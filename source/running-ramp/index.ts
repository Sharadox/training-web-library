import { doseFor } from "@sharadox/training-web-library/dose-for";
import type { Exercise } from "@sharadox/training-web-library/exercise/type";
import { programPhase } from "@sharadox/training-web-library/program-phase";
import type { Program } from "@sharadox/training-web-library/program/type";
import type { RunningWeek } from "@sharadox/training-web-library/running-ramp/type";

/**
 * The running minutes a program plans for each of its first `weekCount` weeks, to check how fast running grows (see
 * `rampCheck`). It counts, in every `run` session of the week, the prescriptions of cardio exercises measured in
 * minutes: sets × minutes (the top of a range, the most it may be) × the share spent running (`runShare`, 1 when
 * omitted, so a walk–run of 20 minutes at 0.5 counts 10). Warm-up walks (not cardio) and distances (meters, such as
 * strides) are left out.
 *
 * @throws When a prescription names an exercise missing from `exercises`.
 * @example
 * rampCheck(runningRamp(program, exercises, 12)).filter(({ flagged }) => flagged); // [] when the ramp is gentle
 */
export function runningRamp(program: Program, exercises: readonly Exercise[], weekCount: number): RunningWeek[] {
  const byIdentifier = new Map(exercises.map((exercise) => [exercise.identifier, exercise]));
  const sessions = program.week.flatMap((day) => day.sessions).filter((session) => session.kind === "run");
  return Array.from({ length: weekCount }, (_, index) => {
    const week = index + 1;
    const phase = programPhase(program, week);
    let minutes = 0;
    for (const prescription of sessions.flatMap((session) => session.blocks.flatMap((block) => block.items))) {
      const exercise = byIdentifier.get(prescription.exercise);
      if (!exercise) throw new Error(`The exercise "${prescription.exercise}" is not in the list.`);
      if (exercise.category !== "cardio" || exercise.measure !== "minutes") continue;
      const dose = doseFor(prescription, phase);
      const amount = typeof dose.amount === "number" ? dose.amount : dose.amount[1];
      minutes += dose.sets * amount * (dose.runShare ?? 1);
    }
    return { week, phase: phase.identifier, deload: phase.deload, minutes };
  });
}
