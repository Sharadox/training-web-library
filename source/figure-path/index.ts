import { drawingNumber } from "@sharadox/training-web-library/drawing-number";
import type { FigurePath } from "@sharadox/training-web-library/figure-path/type";
import type { Point, PosePoint } from "@sharadox/training-web-library/pose-point/type";

/**
 * Turns a posed figure's points into SVG path data: legs hip–knee–ankle–toe, arms shoulder–elbow–hand, the torso
 * hip–shoulders–neck, and the head's center. Every pose gives the same commands, so SMIL can animate `d` from one
 * frame to the next.
 *
 * @example
 * figurePath(posePoint(pose, "right")).nearLeg; // "M50 54L50 72L50 90L56 90"
 */
export function figurePath(point: PosePoint): FigurePath {
  const line = (...points: Point[]) =>
    points.map(({ x, y }, index) => `${index === 0 ? "M" : "L"}${drawingNumber(x)} ${drawingNumber(y)}`).join("");
  return {
    farLeg: line(point.hip, point["far-knee"], point["far-ankle"], point["far-toe"]),
    farArm: line(point["far-shoulder"], point["far-elbow"], point["far-hand"]),
    torso: line(point.hip, point["near-shoulder"], point.neck),
    head: { x: drawingNumber(point.head.x), y: drawingNumber(point.head.y) },
    nearLeg: line(point.hip, point["near-knee"], point["near-ankle"], point["near-toe"]),
    nearArm: line(point["near-shoulder"], point["near-elbow"], point["near-hand"]),
  };
}
