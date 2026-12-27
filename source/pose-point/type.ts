import type { Joint } from "@sharadox/training-web-library/movement-figure/type";

/** A point of the 100 × 100 drawing (y grows downward). */
export type Point = { x: number; y: number };

/** Every point of a posed figure: the contract's joints, plus the far shoulder and elbow and both toes. */
export type PosePoint = Readonly<Record<Joint | "far-shoulder" | "far-elbow" | "near-toe" | "far-toe", Point>>;
