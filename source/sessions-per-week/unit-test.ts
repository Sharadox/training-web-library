import { expect, test } from "vitest";
import { sessionsPerWeek } from "@sharadox/training-web-library/sessions-per-week";
import { DAYS } from "@sharadox/training-web-library/test-fixture/training-day";
import { PROGRAM, START } from "@sharadox/training-web-library/test-fixture/program";

test("counts the planned sessions of each ISO week and those done, from the start's week to today's", () => {
  expect(sessionsPerWeek(DAYS, PROGRAM, START, "2027-01-05")).toEqual([
    { week: "2026-W53", done: 4, planned: 4 },
    { week: "2027-W01", done: 3, planned: 4 },
  ]);
  expect(sessionsPerWeek(DAYS, PROGRAM, START, "2026-12-27")).toEqual([]);
});
