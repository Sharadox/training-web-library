import type { Prop } from "@sharadox/training-web-library/movement-figure/type";

export type FigurePropProperties = {
  prop: Prop;
  /** Which way the figure faces (a chair's back goes behind it). */
  facing: "right" | "left";
  /** The towel's path data per frame, from the near hand to its end (only a towel uses it). */
  towel: readonly string[];
  /** Seconds for one repetition. */
  duration: number;
};
