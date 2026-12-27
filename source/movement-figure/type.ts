/**
 * A figure seen from the side, drawn from joint angles (forward kinematics), so limbs keep their length while it
 * moves. Angles are in degrees, measured from straight down (0), counterclockwise positive when the figure faces
 * right (90 points forward, toward the face; 180 straight up; -90 backward). Every angle is absolute (from the
 * vertical), not relative to the parent segment: a segment of length L at angle a goes from (x, y) to
 * (x + L·sin a, y + L·cos a) facing right (x mirrored facing left).
 */
export type Pose = {
  /** The hip's position in the 0–100 × 0–100 drawing (y grows downward; the floor is at y 90). */
  hip: { x: number; y: number };
  /** The torso from hip to neck (180 = upright). */
  torso: number;
  /** The head from the neck (180 = looking straight ahead, upright). */
  head: number;
  /** The near and far arm: upper arm from the shoulder, forearm from the elbow. */
  arm: { near: Limb; far: Limb };
  /** The near and far leg: thigh from the hip, shin from the knee; the foot from the ankle (90 = flat, toes forward). */
  leg: { near: Leg; far: Leg };
};

export type Limb = { upper: number; lower: number };
export type Leg = Limb & { foot: number };

/** A thing drawn behind the figure, in the drawing's coordinates. */
export type Prop =
  | { kind: "floor" }
  | { kind: "wall"; x: number }
  | { kind: "table"; x: number; width: number; height: number }
  | { kind: "chair"; x: number }
  | { kind: "step"; x: number; width: number; height: number }
  | { kind: "door"; x: number }
  | { kind: "towel"; from: "near-hand"; to: { x: number; y: number } }
  | { kind: "path"; from: { x: number; y: number }; to: { x: number; y: number } };

/** The drawing of one exercise: its key poses, played in order and back to the first, and what surrounds it. */
export type MovementFigure = {
  /** Two or more poses; one pose means a hold, drawn still. */
  poses: readonly Pose[];
  /** Seconds for one whole repetition (every pose and back). */
  duration: number;
  /** Which way the figure faces. */
  facing: "right" | "left";
  props: readonly Prop[];
  /** Points to mark: where the work is felt (drawn as a soft dot), in pose 0's coordinates by joint name. */
  highlight?: readonly Joint[];
};

export type Joint =
  | "head"
  | "neck"
  | "near-shoulder"
  | "near-elbow"
  | "near-hand"
  | "far-hand"
  | "hip"
  | "near-knee"
  | "near-ankle"
  | "far-knee"
  | "far-ankle";

export type MovementFigureProperties = {
  figure: MovementFigure;
  /** The accessible name of the drawing (the exercise's title). */
  title: string;
  /** Overrides the visitor's motion preference: false draws the poses still, side by side. */
  animated?: boolean;
  className?: string;
};
