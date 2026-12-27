import { expect, test } from "vitest";
import { SOFT_TONE } from "@sharadox/training-web-library/figure-tone";

test("the softer tone is the middleground, else the foreground at 45%", () => {
  expect(SOFT_TONE).toBe("var(--middleground, color-mix(in srgb, currentColor 45%, transparent))");
});
