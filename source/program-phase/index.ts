import type { Phase, Program } from "@sharadox/training-web-library/program/type";

/**
 * The phase a program week (counted from 1) belongs to. The phases repeat: after the last week of the last phase the
 * program starts again from the first, so week 5 of a 4-week program is week 1 again.
 *
 * @throws When the program has no phases, or no phase covers the week (a gap between phases).
 * @example
 * programPhase(program, programWeek(startDate, today)).deload; // true in a deload week
 */
export function programPhase<Locale extends string>(program: Program<Locale>, week: number): Phase<Locale> {
  const length = Math.max(0, ...program.phases.map(({ weeks }) => weeks[1]));
  if (length === 0) throw new Error(`The program "${program.identifier}" has no phases.`);
  const cycled = ((((week - 1) % length) + length) % length) + 1;
  const phase = program.phases.find(({ weeks }) => weeks[0] <= cycled && cycled <= weeks[1]);
  if (!phase) throw new Error(`No phase of the program "${program.identifier}" covers week ${cycled}.`);
  return phase;
}
