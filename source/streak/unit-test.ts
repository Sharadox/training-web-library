import { expect, test } from "vitest";
import { streak } from "@sharadox/training-web-library/streak";
import { DAYS } from "@sharadox/training-web-library/test-fixture/training-day";
import { PROGRAM, START } from "@sharadox/training-web-library/test-fixture/program";

test("counts the training days in a row with every planned session done, back from today", () => {
  // 2027-01-07 and 2027-01-06 done; 2027-01-04 missed its run.
  expect(streak(DAYS, PROGRAM, START, "2027-01-08")).toBe(2);
  // Rest days and empty days neither count nor break it.
  expect(streak(DAYS.slice(0, 3), PROGRAM, START, "2027-01-03")).toBe(3);
});

test("today not done yet doesn't break the streak", () => {
  expect(streak(DAYS.slice(0, 3), PROGRAM, START, "2027-01-04")).toBe(3);
  expect(streak(DAYS.slice(0, 2), PROGRAM, START, "2026-12-31")).toBe(2);
});

test("is 0 before the start or when the last planned day was missed", () => {
  expect(streak(DAYS, PROGRAM, START, "2026-12-20")).toBe(0);
  expect(streak([], PROGRAM, START, "2026-12-30")).toBe(0);
});
