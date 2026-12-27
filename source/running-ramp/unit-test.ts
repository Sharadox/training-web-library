import { expect, test } from "vitest";
import { runningRamp } from "@sharadox/training-web-library/running-ramp";
import { EXERCISES, PROGRAM, RUN } from "@sharadox/training-web-library/test-fixture/program";

const RUN_DAY = PROGRAM.week[0]!;

test("sums the planned running minutes of each week from the run sessions' cardio minutes", () => {
  // Two runs a week; base: 25 minutes (the top of the range) at half running = 12.5 each; deload: 15 × 0.4 = 6 each.
  expect(runningRamp(PROGRAM, EXERCISES, 5)).toEqual([
    { week: 1, phase: "base", deload: false, minutes: 25 },
    { week: 2, phase: "base", deload: false, minutes: 25 },
    { week: 3, phase: "base", deload: false, minutes: 25 },
    { week: 4, phase: "deload", deload: true, minutes: 12 },
    { week: 5, phase: "base", deload: false, minutes: 25 },
  ]);
});

test("refuses a prescription of an unknown exercise", () => {
  expect(() => runningRamp(PROGRAM, EXERCISES.slice(0, 5), 1)).toThrow('The exercise "walk-run" is not in the list.');
});

test("a cardio prescription without a running share counts as running all the way", () => {
  const program = {
    ...PROGRAM,
    week: [
      {
        ...RUN_DAY,
        sessions: [
          {
            ...RUN,
            blocks: [{ ...RUN.blocks[0]!, items: [{ exercise: "walk-run", dose: { sets: 2, amount: 10, rest: 60 } }] }],
          },
        ],
      },
    ],
  };
  expect(runningRamp(program, EXERCISES, 1)).toEqual([{ week: 1, phase: "base", deload: false, minutes: 20 }]);
});
