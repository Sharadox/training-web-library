import { expect, test } from "vitest";
import { doseFor } from "@sharadox/training-web-library/dose-for";

test("resolves a dose for a phase: one dose for all, the phase's own, or the default", () => {
  const plain = { sets: 1, amount: 10, rest: 0 };
  expect(doseFor({ exercise: "a", dose: plain }, { identifier: "base" })).toBe(plain);
  const base = { sets: 3, amount: 8, rest: 90 };
  const fallback = { sets: 2, amount: 8, rest: 90 };
  expect(doseFor({ exercise: "a", dose: { base, default: fallback } }, { identifier: "base" })).toBe(base);
  expect(doseFor({ exercise: "a", dose: { base, default: fallback } }, { identifier: "deload" })).toBe(fallback);
});

test("refuses a phase the prescription has no dose for", () => {
  expect(() =>
    doseFor({ exercise: "push-up", dose: { base: { sets: 3, amount: 8, rest: 90 } } }, { identifier: "deload" }),
  ).toThrow('The prescription of "push-up" has no dose for the phase "deload" and no "default".');
});
