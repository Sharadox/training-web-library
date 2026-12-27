import { expect, test } from "vitest";
import { isSessionDone, sessionProgress } from "@sharadox/training-web-library/session-progress";
import { PUSH, REST } from "@sharadox/training-web-library/test-fixture/program";

const BASE = { identifier: "base" };

test("counts the sets done, overall, per exercise and per block", () => {
  const record = {
    done: false,
    sets: { "push-up": [{ done: true }, { done: true }, { done: false }], "arm-circle": [{ done: true }] },
  };
  expect(sessionProgress(PUSH, record, BASE)).toEqual({
    done: 3,
    total: 7,
    exercise: { "arm-circle": { done: 1, total: 1 }, "push-up": { done: 2, total: 4 }, plank: { done: 0, total: 2 } },
    block: { "warm-up": { done: 2, total: 2 }, main: { done: 1, total: 5 } },
  });
  expect(sessionProgress(PUSH, undefined, BASE).done).toBe(0);
});

test("a session is done when marked done or when every set is done", () => {
  const all = (count: number) => Array.from({ length: count }, () => ({ done: true }));
  expect(isSessionDone(PUSH, undefined, BASE)).toBe(false);
  expect(isSessionDone(PUSH, { done: true, sets: {} }, BASE)).toBe(true);
  expect(
    isSessionDone(PUSH, { done: false, sets: { "arm-circle": all(1), "push-up": all(4), plank: all(2) } }, BASE),
  ).toBe(true);
  expect(isSessionDone(PUSH, { done: false, sets: { "arm-circle": all(1), "push-up": all(4) } }, BASE)).toBe(false);
  expect(isSessionDone(REST, { done: false, sets: {} }, BASE)).toBe(false);
});
