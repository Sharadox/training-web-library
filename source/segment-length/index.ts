/**
 * The fixed lengths of a movement figure's segments, in drawing units (the drawing is 100 × 100). The proportions are
 * an adult's: legs about half the height, arms reaching mid-thigh. Standing, the figure is 75 units tall, from the
 * floor (y 90) to the top of the head (y 15).
 *
 * @example
 * SEGMENT_LENGTH.thigh + SEGMENT_LENGTH.shin; // 36: hip to ankle, standing
 */
export const SEGMENT_LENGTH = {
  /** Hip to shoulders (the top of the torso). */
  torso: 26,
  /** Shoulders to the bottom of the head. */
  neck: 3,
  /** The head is a circle of this radius, its bottom on the neck. */
  headRadius: 5,
  upperArm: 13,
  forearm: 12,
  thigh: 18,
  shin: 18,
  /** Ankle to toes. */
  foot: 6,
} as const;

/**
 * The hip's height (y) of a figure standing straight on the floor (y 90): with the thigh and shin straight down
 * (angle 0), the ankles touch the floor. A figure sitting, squatting or kneeling places its hip from its own angles.
 *
 * @example
 * const hip = { x: 50, y: STANDING_HIP_HEIGHT }; // standing in the middle of the drawing
 */
export const STANDING_HIP_HEIGHT = 90 - SEGMENT_LENGTH.thigh - SEGMENT_LENGTH.shin;
