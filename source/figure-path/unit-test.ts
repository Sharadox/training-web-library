import { expect, test } from "vitest";
import type { Pose } from "@sharadox/training-web-library/movement-figure/type";
import { figurePath } from "@sharadox/training-web-library/figure-path";
import { posePoint } from "@sharadox/training-web-library/pose-point";

const STANDING: Pose = {
  hip: { x: 50, y: 54 },
  torso: 180,
  head: 180,
  arm: { near: { upper: 0, lower: 90 }, far: { upper: 0, lower: 0 } },
  leg: { near: { upper: 0, lower: 0, foot: 90 }, far: { upper: 0, lower: 0, foot: 90 } },
};

test("draws each limb as one path with the same commands in every pose", () => {
  expect(figurePath(posePoint(STANDING, "right"))).toEqual({
    farLeg: "M50 54L50 72L50 90L56 90",
    farArm: "M50 28L50 41L50 53",
    torso: "M50 54L50 28L50 25",
    head: { x: "50", y: "20" },
    nearLeg: "M50 54L50 72L50 90L56 90",
    nearArm: "M50 28L50 41L62 41",
  });
});
