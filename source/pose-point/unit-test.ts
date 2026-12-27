import { expect, test } from "vitest";
import type { Pose } from "@sharadox/training-web-library/movement-figure/type";
import { posePoint } from "@sharadox/training-web-library/pose-point";
import { SEGMENT_LENGTH, STANDING_HIP_HEIGHT } from "@sharadox/training-web-library/segment-length";

const STANDING: Pose = {
  hip: { x: 50, y: STANDING_HIP_HEIGHT },
  torso: 180,
  head: 180,
  arm: { near: { upper: 0, lower: 0 }, far: { upper: 0, lower: 0 } },
  leg: { near: { upper: 0, lower: 0, foot: 90 }, far: { upper: 0, lower: 0, foot: 90 } },
};

test("a pose with every angle 0 or 180 stands on the floor when the hip is at the standing height", () => {
  expect(STANDING_HIP_HEIGHT).toBe(54);
  const point = posePoint(STANDING, "right");
  expect(point["near-ankle"].y).toBeCloseTo(90);
  expect(point["far-ankle"].y).toBeCloseTo(90);
  expect(point["near-ankle"].x).toBeCloseTo(50);
  expect(point["near-toe"]).toEqual({ x: expect.closeTo(56), y: expect.closeTo(90) });
  expect(point["near-shoulder"].y).toBeCloseTo(28);
  expect(point.neck.y).toBeCloseTo(25);
  expect(point.head.y).toBeCloseTo(20);
  expect(point["near-hand"].y).toBeCloseTo(53);
  expect(point["far-shoulder"]).toEqual(point["near-shoulder"]);
  expect(point.hip).toEqual({ x: 50, y: 54 });
});

test("90 points forward, toward the face, and facing left mirrors it around the hip", () => {
  const reach: Pose = { ...STANDING, arm: { near: { upper: 90, lower: 90 }, far: { upper: -90, lower: 180 } } };
  const right = posePoint(reach, "right");
  expect(right["near-elbow"]).toEqual({ x: expect.closeTo(63), y: expect.closeTo(28) });
  expect(right["near-hand"]).toEqual({ x: expect.closeTo(75), y: expect.closeTo(28) });
  expect(right["far-elbow"]).toEqual({ x: expect.closeTo(37), y: expect.closeTo(28) });
  expect(right["far-hand"]).toEqual({ x: expect.closeTo(37), y: expect.closeTo(16) });
  const left = posePoint(reach, "left");
  expect(left["near-hand"]).toEqual({ x: expect.closeTo(25), y: expect.closeTo(28) });
  expect(left["near-toe"].x).toBeCloseTo(44);
});

test("the segment lengths are fixed and documented", () => {
  expect(SEGMENT_LENGTH).toEqual({
    torso: 26,
    neck: 3,
    headRadius: 5,
    upperArm: 13,
    forearm: 12,
    thigh: 18,
    shin: 18,
    foot: 6,
  });
});
