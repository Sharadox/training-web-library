import { expect, test } from "vitest";
import type { Pose } from "@sharadox/training-web-library/movement-figure/type";
import { poseInterpolate } from "@sharadox/training-web-library/pose-interpolate";

const FROM: Pose = {
  hip: { x: 40, y: 54 },
  torso: 180,
  head: 180,
  arm: { near: { upper: 0, lower: 0 }, far: { upper: 10, lower: 20 } },
  leg: { near: { upper: 0, lower: 0, foot: 90 }, far: { upper: 0, lower: 0, foot: 90 } },
};
const TO: Pose = {
  hip: { x: 60, y: 70 },
  torso: 140,
  head: 160,
  arm: { near: { upper: 90, lower: 100 }, far: { upper: 30, lower: 60 } },
  leg: { near: { upper: 80, lower: -20, foot: 70 }, far: { upper: 40, lower: 0, foot: 110 } },
};

test("moves every angle and the hip in a straight line between two poses", () => {
  expect(poseInterpolate(FROM, TO, 0)).toEqual(FROM);
  expect(poseInterpolate(FROM, TO, 1)).toEqual(TO);
  expect(poseInterpolate(FROM, TO, 0.5)).toEqual({
    hip: { x: 50, y: 62 },
    torso: 160,
    head: 170,
    arm: { near: { upper: 45, lower: 50 }, far: { upper: 20, lower: 40 } },
    leg: { near: { upper: 40, lower: -10, foot: 80 }, far: { upper: 20, lower: 0, foot: 100 } },
  });
});
