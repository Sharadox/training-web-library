import type { Pose } from "@sharadox/training-web-library/movement-figure/type";
import type { Point, PosePoint } from "@sharadox/training-web-library/pose-point/type";
import { SEGMENT_LENGTH } from "@sharadox/training-web-library/segment-length";

/**
 * Places every joint of a pose by forward kinematics: each segment starts where its parent ends and keeps its fixed
 * length (`SEGMENT_LENGTH`). Angles are absolute, in degrees from straight down, counterclockwise when facing right
 * (90 forward, 180 up, -90 backward); facing left mirrors them around the hip. The shoulders are at the top of the
 * torso, the neck 3 above them, and the head's center (`head`) one radius above the neck.
 *
 * @example
 * const point = posePoint(pose, "right");
 * point["near-ankle"]; // { x: 50, y: 90 } for a figure standing with its hip at (50, 54)
 */
export function posePoint(pose: Pose, facing: "right" | "left"): PosePoint {
  const side = facing === "right" ? 1 : -1;
  const step = (from: Point, angle: number, length: number): Point => {
    const radians = (angle * Math.PI) / 180;
    return { x: from.x + side * length * Math.sin(radians), y: from.y + length * Math.cos(radians) };
  };
  const hip = { x: pose.hip.x, y: pose.hip.y };
  const shoulder = step(hip, pose.torso, SEGMENT_LENGTH.torso);
  const neck = step(shoulder, pose.head, SEGMENT_LENGTH.neck);
  const head = step(neck, pose.head, SEGMENT_LENGTH.headRadius);
  const arm = (side: "near" | "far") => {
    const elbow = step(shoulder, pose.arm[side].upper, SEGMENT_LENGTH.upperArm);
    return { elbow, hand: step(elbow, pose.arm[side].lower, SEGMENT_LENGTH.forearm) };
  };
  const leg = (side: "near" | "far") => {
    const knee = step(hip, pose.leg[side].upper, SEGMENT_LENGTH.thigh);
    const ankle = step(knee, pose.leg[side].lower, SEGMENT_LENGTH.shin);
    return { knee, ankle, toe: step(ankle, pose.leg[side].foot, SEGMENT_LENGTH.foot) };
  };
  const nearArm = arm("near");
  const farArm = arm("far");
  const nearLeg = leg("near");
  const farLeg = leg("far");
  return {
    head,
    neck,
    "near-shoulder": shoulder,
    "far-shoulder": shoulder,
    "near-elbow": nearArm.elbow,
    "near-hand": nearArm.hand,
    "far-elbow": farArm.elbow,
    "far-hand": farArm.hand,
    hip,
    "near-knee": nearLeg.knee,
    "near-ankle": nearLeg.ankle,
    "near-toe": nearLeg.toe,
    "far-knee": farLeg.knee,
    "far-ankle": farLeg.ankle,
    "far-toe": farLeg.toe,
  };
}
