import { expect, test } from "vitest";
import { dayDate } from "@sharadox/training-web-library/day-date";
import { dayNumber } from "@sharadox/training-web-library/day-number";

test("turns a day number back into yyyy-mm-dd", () => {
  expect(dayDate(0)).toBe("1970-01-01");
  expect(dayDate(dayNumber("2026-12-28"))).toBe("2026-12-28");
  expect(dayDate(dayNumber("2024-02-29") + 1)).toBe("2024-03-01");
});
