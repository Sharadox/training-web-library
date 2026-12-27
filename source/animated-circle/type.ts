import type { CSSProperties } from "react";

export type AnimatedCircleProperties = {
  /** The center of every frame, as drawing numbers (see `drawingNumber`); one center draws it still. */
  centers: readonly { x: string; y: string }[];
  radius: number;
  /** Seconds for all the frames. */
  duration: number;
  style?: CSSProperties;
};
