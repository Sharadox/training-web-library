import { expect, test } from "vitest";
import { drawingNumber } from "@sharadox/training-web-library/drawing-number";

test("writes a coordinate with at most two decimals and never as -0", () => {
  expect(drawingNumber(12.3456)).toBe("12.35");
  expect(drawingNumber(40)).toBe("40");
  expect(drawingNumber(-0.001)).toBe("0");
  expect(drawingNumber(-3.1)).toBe("-3.1");
});
