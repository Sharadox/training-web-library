import type { Dose, Prescription } from "@sharadox/training-web-library/program/type";

/**
 * The dose of a prescription in a phase: the one dose it has for every phase, else the dose under the phase's
 * identifier, else the one under `default`.
 *
 * @throws When there is none of those, naming the exercise and the phase.
 * @example
 * doseFor({ exercise: "push-up", dose: { base: { sets: 3, amount: 8, rest: 90 }, default: { sets: 2, amount: 8, rest: 90 } } }, { identifier: "deload" });
 * // { sets: 2, amount: 8, rest: 90 }
 */
export function doseFor(prescription: Pick<Prescription, "exercise" | "dose">, phase: { identifier: string }): Dose {
  const { dose } = prescription;
  if (typeof dose.sets === "number" && "amount" in dose) return dose as Dose;
  const record = dose as Readonly<Record<string, Dose>>;
  const found = record[phase.identifier] ?? record.default;
  if (!found) {
    throw new Error(
      `The prescription of "${prescription.exercise}" has no dose for the phase "${phase.identifier}" and no "default".`,
    );
  }
  return found;
}
