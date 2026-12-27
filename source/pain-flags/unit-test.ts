import { expect, test } from "vitest";
import { painFlags } from "@sharadox/training-web-library/pain-flags";
import { DAYS } from "@sharadox/training-web-library/test-fixture/training-day";

test("lists the sessions with pain from 4, or from the minimum given, by date", () => {
  expect(painFlags(DAYS)).toEqual([{ date: "2027-01-04", session: "push-a", pain: 5 }]);
  expect(painFlags([...DAYS].reverse(), 3)).toEqual([
    { date: "2026-12-30", session: "pull-a", pain: 3 },
    { date: "2027-01-04", session: "push-a", pain: 5 },
  ]);
});
