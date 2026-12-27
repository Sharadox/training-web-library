import { expect, test } from "vitest";
import { sessionSetCount } from "@sharadox/training-web-library/session-set-count";
import { PUSH, REST } from "@sharadox/training-web-library/test-fixture/program";

test("counts the sets of a session in a phase", () => {
  expect(sessionSetCount(PUSH, { identifier: "base" })).toBe(7);
  expect(sessionSetCount(PUSH, { identifier: "deload" })).toBe(6);
  expect(sessionSetCount(REST, { identifier: "base" })).toBe(0);
});
