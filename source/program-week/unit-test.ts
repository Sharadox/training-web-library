import { expect, test } from "vitest";
import { programWeek } from "@sharadox/training-web-library/program-week";

test("counts Monday-based weeks from the week of the start date, from 1", () => {
  expect(programWeek("2026-12-28", "2026-12-28")).toBe(1);
  expect(programWeek("2026-12-28", "2027-01-03")).toBe(1);
  expect(programWeek("2026-12-28", "2027-01-04")).toBe(2);
  expect(programWeek("2026-12-31", "2026-12-28")).toBe(1);
  expect(programWeek("2026-12-31", "2027-01-04")).toBe(2);
  expect(programWeek("2026-12-28", "2026-12-27")).toBe(0);
});
