import { expect, test } from "vitest";
import { bestAmount } from "@sharadox/training-web-library/best-amount";
import { DAYS } from "@sharadox/training-web-library/test-fixture/training-day";
import { PROGRAM, START } from "@sharadox/training-web-library/test-fixture/program";

test("gives the most done in one set of an exercise on each date, marking new bests", () => {
  // 2026-12-28: the warm-up's 5, then 12 typed, then the plan's low end (8). 2027-01-04: 13 typed; the 20 wasn't done.
  // 2027-01-02's push session has no sets; the unknown session isn't in the program.
  expect(bestAmount(DAYS, PROGRAM, START, "push-up")).toEqual([
    { date: "2026-12-28", amount: 12, best: true },
    { date: "2027-01-04", amount: 13, best: true },
  ]);
  expect(bestAmount([...DAYS].reverse(), PROGRAM, START, "table-row")).toEqual([
    { date: "2026-12-30", amount: 10, best: true },
  ]);
  const lower = { ...DAYS[0]!, date: "2027-01-11" };
  expect(bestAmount([...DAYS, lower], PROGRAM, START, "push-up").at(-1)).toEqual({
    date: "2027-01-11",
    amount: 12,
    best: false,
  });
});
