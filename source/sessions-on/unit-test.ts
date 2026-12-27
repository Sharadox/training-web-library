import { expect, test } from "vitest";
import { sessionsOn } from "@sharadox/training-web-library/sessions-on";
import { PROGRAM, START } from "@sharadox/training-web-library/test-fixture/program";

test("gives the sessions of a date's weekday, none before the start or on an empty day", () => {
  expect(sessionsOn(PROGRAM, "2026-12-28", START).map(({ identifier }) => identifier)).toEqual(["push-a", "run-a"]);
  expect(sessionsOn(PROGRAM, "2027-01-03", START).map(({ identifier }) => identifier)).toEqual(["rest"]);
  expect(sessionsOn(PROGRAM, "2026-12-29", START)).toEqual([]);
  expect(sessionsOn(PROGRAM, "2026-12-21", START)).toEqual([]);
});
