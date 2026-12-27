import { expect, test } from "vitest";
import { isoWeek } from "@sharadox/training-web-library/iso-week";

test("names the ISO 8601 week a date belongs to", () => {
  expect(isoWeek("2026-12-28")).toBe("2026-W53");
  expect(isoWeek("2027-01-03")).toBe("2026-W53");
  expect(isoWeek("2027-01-04")).toBe("2027-W01");
  expect(isoWeek("2024-12-30")).toBe("2025-W01");
  expect(isoWeek("2025-06-11")).toBe("2025-W24");
});
