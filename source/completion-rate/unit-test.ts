import { expect, test } from "vitest";
import { completionRate } from "@sharadox/training-web-library/completion-rate";
import { DAYS } from "@sharadox/training-web-library/test-fixture/training-day";
import { PROGRAM, START } from "@sharadox/training-web-library/test-fixture/program";

test("is the share of planned sessions done until today, today's counting only once done", () => {
  expect(completionRate(DAYS, PROGRAM, START, "2027-01-08")).toBe(7 / 8);
  // 2027-01-07's run is done and counts; on 2027-01-11, Monday's two sessions aren't done yet and don't count.
  expect(completionRate(DAYS, PROGRAM, START, "2027-01-11")).toBe(7 / 8);
  expect(completionRate(DAYS, PROGRAM, START, "2026-12-28")).toBe(1);
  expect(completionRate([], PROGRAM, START, "2026-12-28")).toBeNull();
});
