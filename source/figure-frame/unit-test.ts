import { expect, test } from "vitest";
import type { MovementFigure, Pose } from "@sharadox/training-web-library/movement-figure/type";
import { figureFrame } from "@sharadox/training-web-library/figure-frame";

const pose = (torso: number): Pose => ({
  hip: { x: 50, y: 54 },
  torso,
  head: 180,
  arm: { near: { upper: 0, lower: 0 }, far: { upper: 0, lower: 0 } },
  leg: { near: { upper: 0, lower: 0, foot: 90 }, far: { upper: 0, lower: 0, foot: 90 } },
});
const figure = (poses: Pose[]): MovementFigure => ({ poses, duration: 2, facing: "right", props: [] });

test("plays the poses in order and back to the first, easing in and out of each", () => {
  const two = figure([pose(180), pose(100)]);
  expect(figureFrame(two, 0).torso).toBe(180);
  expect(figureFrame(two, 0.25).torso).toBeCloseTo(140);
  expect(figureFrame(two, 0.125).torso).toBeGreaterThan(160);
  expect(figureFrame(two, 0.5).torso).toBeCloseTo(100);
  expect(figureFrame(two, 0.75).torso).toBeCloseTo(140);
  expect(figureFrame(two, 1).torso).toBeCloseTo(180);
  const three = figure([pose(180), pose(120), pose(90)]);
  expect(figureFrame(three, 1 / 3).torso).toBeCloseTo(120);
  expect(figureFrame(three, 2 / 3).torso).toBeCloseTo(90);
  expect(figureFrame(three, 5 / 6).torso).toBeCloseTo(135);
});

test("a single pose is a hold, and times outside 0–1 are clamped", () => {
  expect(figureFrame(figure([pose(170)]), 0.6).torso).toBe(170);
  expect(figureFrame(figure([pose(180), pose(100)]), -1).torso).toBe(180);
  expect(figureFrame(figure([pose(180), pose(100)]), 2).torso).toBeCloseTo(180);
});

test("refuses a figure without poses", () => {
  expect(() => figureFrame(figure([]), 0)).toThrow("A movement figure needs at least one pose.");
});
