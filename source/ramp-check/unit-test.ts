import { expect, test } from "vitest";
import { rampCheck } from "@sharadox/training-web-library/ramp-check";

const week = (minutes: number, deload = false) => ({ minutes, deload });

test("compares each week with the previous non-deload week and flags rises above 10%", () => {
  expect(rampCheck([week(20), week(22), week(25), week(12, true), week(24), week(27)])).toEqual([
    { week: 1, minutes: 20, ratio: null, flagged: false },
    { week: 2, minutes: 22, ratio: 1.1, flagged: false },
    { week: 3, minutes: 25, ratio: 25 / 22, flagged: true },
    { week: 4, minutes: 12, ratio: 12 / 25, flagged: false },
    { week: 5, minutes: 24, ratio: 24 / 25, flagged: false },
    { week: 6, minutes: 27, ratio: 27 / 24, flagged: true },
  ]);
});

test("a week after a week without running has nothing to compare with", () => {
  expect(rampCheck([week(0), week(10)])).toEqual([
    { week: 1, minutes: 0, ratio: null, flagged: false },
    { week: 2, minutes: 10, ratio: null, flagged: false },
  ]);
});
