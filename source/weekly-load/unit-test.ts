import { expect, test } from "vitest";
import { weeklyLoad } from "@sharadox/training-web-library/weekly-load";
import { DAYS } from "@sharadox/training-web-library/test-fixture/training-day";
import { PROGRAM } from "@sharadox/training-web-library/test-fixture/program";

test("adds effort × minutes of the rated sessions of each ISO week (session-RPE load)", () => {
  // W53: push 6 × 40 + run 4 × 30 + Saturday's extra push 9 × 40; W01: push 7 × 40 (the unknown session has no minutes).
  expect(weeklyLoad(DAYS, PROGRAM)).toEqual([
    { week: "2026-W53", sessions: 3, load: 720 },
    { week: "2027-W01", sessions: 1, load: 280 },
  ]);
});
