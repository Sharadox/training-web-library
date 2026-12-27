import { expect, test } from "vitest";
import { programPhase } from "@sharadox/training-web-library/program-phase";
import { PROGRAM } from "@sharadox/training-web-library/test-fixture/program";

test("finds the phase of a program week, starting over after the last", () => {
  expect(programPhase(PROGRAM, 1).identifier).toBe("base");
  expect(programPhase(PROGRAM, 3).identifier).toBe("base");
  expect(programPhase(PROGRAM, 4).identifier).toBe("deload");
  expect(programPhase(PROGRAM, 5).identifier).toBe("base");
  expect(programPhase(PROGRAM, 8).identifier).toBe("deload");
  expect(programPhase(PROGRAM, 0).identifier).toBe("deload");
});

test("refuses a program without phases or with a week no phase covers", () => {
  expect(() => programPhase({ ...PROGRAM, phases: [] }, 1)).toThrow('The program "test" has no phases.');
  const gap = { ...PROGRAM, phases: PROGRAM.phases.map((phase) => ({ ...phase, weeks: [4, 4] as const })) };
  expect(() => programPhase(gap, 2)).toThrow('No phase of the program "test" covers week 2.');
});
