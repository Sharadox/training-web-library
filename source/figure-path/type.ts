/** A posed figure as drawing commands: one path per limb (always the same commands) and the head's center. */
export type FigurePath = {
  farLeg: string;
  farArm: string;
  torso: string;
  head: { x: string; y: string };
  nearLeg: string;
  nearArm: string;
};
