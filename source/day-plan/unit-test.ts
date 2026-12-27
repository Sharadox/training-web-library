import { expect, test } from "vitest";
import { dayPlan } from "@sharadox/training-web-library/day-plan";
import { DAYS } from "@sharadox/training-web-library/test-fixture/training-day";
import { PROGRAM, START } from "@sharadox/training-web-library/test-fixture/program";

test("lists a date's planned sessions (rest left out) with whether each was done", () => {
  const byDate = new Map(DAYS.map((day) => [day.date, day]));
  expect(dayPlan(PROGRAM, START, "2027-01-04", byDate)).toEqual([
    { session: expect.objectContaining({ identifier: "push-a" }), done: true },
    { session: expect.objectContaining({ identifier: "run-a" }), done: false },
  ]);
  expect(dayPlan(PROGRAM, START, "2026-12-30", byDate)).toEqual([
    { session: expect.objectContaining({ identifier: "pull-a" }), done: true },
  ]);
  expect(dayPlan(PROGRAM, START, "2027-01-03", byDate)).toEqual([]);
  expect(dayPlan(PROGRAM, START, "2027-01-11", byDate)).toEqual([
    { session: expect.objectContaining({ identifier: "push-a" }), done: false },
    { session: expect.objectContaining({ identifier: "run-a" }), done: false },
  ]);
  expect(dayPlan(PROGRAM, START, "2026-12-21", byDate)).toEqual([]);
});
