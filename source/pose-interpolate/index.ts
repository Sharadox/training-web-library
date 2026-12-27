import type { Leg, Limb, Pose } from "@sharadox/training-web-library/movement-figure/type";

/**
 * The pose a share `t` (0–1) of the way from one pose to the next: every angle and the hip move in a straight line,
 * so limbs keep their length (the drawing is rebuilt from the angles). Angles are not wrapped: going from 170 to
 * -170 turns the long way, through 0, so write poses with the angles that should turn.
 *
 * @example
 * poseInterpolate(standing, squatting, 0.5); // halfway down
 */
export function poseInterpolate(from: Pose, to: Pose, t: number): Pose {
  const mix = (a: number, b: number) => a + (b - a) * t;
  const limb = (a: Limb, b: Limb): Limb => ({ upper: mix(a.upper, b.upper), lower: mix(a.lower, b.lower) });
  const leg = (a: Leg, b: Leg): Leg => ({ ...limb(a, b), foot: mix(a.foot, b.foot) });
  return {
    hip: { x: mix(from.hip.x, to.hip.x), y: mix(from.hip.y, to.hip.y) },
    torso: mix(from.torso, to.torso),
    head: mix(from.head, to.head),
    arm: { near: limb(from.arm.near, to.arm.near), far: limb(from.arm.far, to.arm.far) },
    leg: { near: leg(from.leg.near, to.leg.near), far: leg(from.leg.far, to.leg.far) },
  };
}
