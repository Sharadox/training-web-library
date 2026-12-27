import { expect, test } from "vitest";
import { dayDate } from "@sharadox/training-web-library/day-date";
import { dayNumber } from "@sharadox/training-web-library/day-number";
import { streak } from "@sharadox/training-web-library/streak";
import { PROGRAM, START } from "@sharadox/training-web-library/test-fixture/program";
import type { TrainingDay } from "@sharadox/training-web-library/training-record/type";

const YEAR: TrainingDay[] = Array.from({ length: 365 }, (_, index) => ({
  date: dayDate(dayNumber(START) + index),
  sessions: {
    "push-a": { done: true, sets: {} },
    "run-a": { done: true, sets: {} },
    "pull-a": { done: true, sets: {} },
  },
  runs: [],
}));

test("a year-long streak takes well under 50 milliseconds", async ({ bench }) => {
  const result = await bench("streak", () => streak(YEAR, PROGRAM, START, YEAR.at(-1)?.date ?? START)).run();
  expect(result.latency.mean).toBeLessThan(50);
});
