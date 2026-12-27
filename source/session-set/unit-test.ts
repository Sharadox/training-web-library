import { expect, test } from "vitest";
import { sessionSets } from "@sharadox/training-web-library/session-set";
import { PUSH } from "@sharadox/training-web-library/test-fixture/program";

test("lists every set of a session in order, with its record, an exercise's sets shared across its blocks", () => {
  const record = {
    done: false,
    sets: { "push-up": [{ done: true }, { done: true, amount: 11 }, { done: false }], plank: [{ done: true }] },
  };
  const sets = sessionSets(PUSH, record, { identifier: "base" });
  expect(sets).toHaveLength(1 + 1 + 3 + 2);
  expect(sets.map(({ block, exercise, index }) => `${block}:${exercise}:${index}`)).toEqual([
    "warm-up:arm-circle:0",
    "warm-up:push-up:0",
    "main:push-up:1",
    "main:push-up:2",
    "main:push-up:3",
    "main:plank:0",
    "main:plank:1",
  ]);
  expect(sets[2]?.record).toEqual({ done: true, amount: 11 });
  expect(sets[2]?.dose.amount).toEqual([8, 12]);
  expect(sets[4]?.record).toBeUndefined();
  expect(sets[0]?.record).toBeUndefined();
  expect(sessionSets(PUSH, undefined, { identifier: "deload" })).toHaveLength(1 + 1 + 2 + 2);
});
