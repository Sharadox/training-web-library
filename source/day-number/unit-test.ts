import { expect, test } from "vitest";
import { dayNumber } from "@sharadox/training-web-library/day-number";

test("counts days from 1970-01-01, whatever the time zone", () => {
  expect(dayNumber("1970-01-01")).toBe(0);
  expect(dayNumber("1970-01-02")).toBe(1);
  expect(dayNumber("2026-12-28")).toBe(20_815);
  expect(dayNumber("1969-12-31")).toBe(-1);
});

test("refuses anything that isn't a real yyyy-mm-dd date", () => {
  expect(() => dayNumber("2026-02-30")).toThrow('"2026-02-30" is not a yyyy-mm-dd date.');
  expect(() => dayNumber("2026-1-01")).toThrow("not a yyyy-mm-dd date");
  expect(() => dayNumber("tomorrow")).toThrow("not a yyyy-mm-dd date");
});
