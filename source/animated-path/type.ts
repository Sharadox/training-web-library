import type { CSSProperties } from "react";

export type AnimatedPathProperties = {
  /** The path data of every frame, evenly spaced over the duration; one frame draws it still. */
  frames: readonly string[];
  /** Seconds for all the frames. */
  duration: number;
  style?: CSSProperties;
};
