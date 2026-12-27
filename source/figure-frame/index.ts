import type { MovementFigure, Pose } from "@sharadox/training-web-library/movement-figure/type";
import { poseInterpolate } from "@sharadox/training-web-library/pose-interpolate";

/**
 * The pose of a figure at a moment of its repetition, `time` from 0 to 1 (clamped). The poses play in order and back
 * to the first, each move taking the same share of the time and easing in and out (a cosine curve), the way a
 * controlled repetition slows at each end. A figure with one pose is a hold: that pose at every moment.
 *
 * @throws When the figure has no pose.
 * @example
 * figureFrame(squat, 0.25); // halfway down (two poses: down at 0.5, back up at 1)
 */
export function figureFrame(figure: MovementFigure, time: number): Pose {
  const { poses } = figure;
  const first = poses[0];
  if (!first) throw new Error("A movement figure needs at least one pose.");
  if (poses.length === 1) return first;
  const progress = Math.min(Math.max(time, 0), 1) * poses.length;
  const index = Math.min(Math.floor(progress), poses.length - 1);
  const from = poses[index] as Pose;
  const to = poses[(index + 1) % poses.length] as Pose;
  const eased = (1 - Math.cos(Math.PI * (progress - index))) / 2;
  return poseInterpolate(from, to, eased);
}
