import { expect, test } from "vitest";
import { runTotals } from "@sharadox/training-web-library/run-totals";
import { DAYS } from "@sharadox/training-web-library/test-fixture/training-day";

test("adds up the runs of each ISO week, with the average pace in seconds per kilometer", () => {
  expect(runTotals(DAYS)).toEqual([
    { week: "2026-W53", runs: 2, meters: 5000, seconds: 2100, walkSeconds: 300, pace: 420 },
    { week: "2027-W01", runs: 1, meters: 4000, seconds: 1500, walkSeconds: 600, pace: 375 },
  ]);
  expect(runTotals([{ date: "2027-01-01", sessions: {}, runs: [{ meters: 0, seconds: 600 }] }])).toEqual([
    { week: "2026-W53", runs: 1, meters: 0, seconds: 600, walkSeconds: 0, pace: null },
  ]);
});
