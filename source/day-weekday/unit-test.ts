import { expect, test } from "vitest";
import { dayWeekday } from "@sharadox/training-web-library/day-weekday";

test("gives the weekday, 1 Monday to 7 Sunday", () => {
  expect(dayWeekday("2026-12-28")).toBe(1);
  expect(dayWeekday("2027-01-01")).toBe(5);
  expect(dayWeekday("2027-01-03")).toBe(7);
  expect(dayWeekday("1969-12-29")).toBe(1);
});
