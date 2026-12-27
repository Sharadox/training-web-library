"use client";
import { useId } from "react";
import { AnimatedCircle } from "@sharadox/training-web-library/animated-circle";
import { AnimatedPath } from "@sharadox/training-web-library/animated-path";
import { drawingNumber } from "@sharadox/training-web-library/drawing-number";
import { figureFrame } from "@sharadox/training-web-library/figure-frame";
import { figurePath } from "@sharadox/training-web-library/figure-path";
import type { FigurePath } from "@sharadox/training-web-library/figure-path/type";
import { FigureProp } from "@sharadox/training-web-library/figure-prop";
import { SOFT_TONE } from "@sharadox/training-web-library/figure-tone";
import type {
  MovementFigure as Figure,
  MovementFigureProperties,
  Pose,
} from "@sharadox/training-web-library/movement-figure/type";
import { posePoint } from "@sharadox/training-web-library/pose-point";
import type { PosePoint } from "@sharadox/training-web-library/pose-point/type";
import { useReducedMotion } from "@sharadox/training-web-library/reduced-motion";
import { SEGMENT_LENGTH } from "@sharadox/training-web-library/segment-length";

/** Frames drawn for each move between two poses (SMIL moves linearly between them, so the easing stays smooth). */
const FRAMES_PER_MOVE = 12;
const SOFT = { stroke: SOFT_TONE };

/** One posed figure per frame: its paths and its points. */
type Frame = { path: FigurePath; point: PosePoint };

const frameOf = (figure: Figure, pose: Pose): Frame => {
  const point = posePoint(pose, figure.facing);
  return { path: figurePath(point), point };
};

/** The figure with its props, moving through `frames` (one frame draws it still). */
function FigureDrawing({ figure, frames }: { figure: Figure; frames: readonly Frame[] }) {
  const { duration } = figure;
  const limb = (name: Exclude<keyof FigurePath, "head">) => frames.map(({ path }) => path[name]);
  const towel = (to: { x: number; y: number }) =>
    frames.map(({ point }) => {
      const hand = point["near-hand"];
      return `M${drawingNumber(hand.x)} ${drawingNumber(hand.y)}L${to.x} ${to.y}`;
    });
  return (
    <>
      <g strokeWidth={1.5}>
        {figure.props.map((prop, index) => (
          <FigureProp
            key={index}
            prop={prop}
            facing={figure.facing}
            towel={prop.kind === "towel" ? towel(prop.to) : []}
            duration={duration}
          />
        ))}
      </g>
      <AnimatedPath frames={limb("farLeg")} duration={duration} style={SOFT} />
      <AnimatedPath frames={limb("farArm")} duration={duration} style={SOFT} />
      <AnimatedPath frames={limb("torso")} duration={duration} />
      <AnimatedCircle
        centers={frames.map(({ path }) => path.head)}
        radius={SEGMENT_LENGTH.headRadius}
        duration={duration}
        style={{ fill: "currentColor", stroke: "none" }}
      />
      <AnimatedPath frames={limb("nearLeg")} duration={duration} />
      <AnimatedPath frames={limb("nearArm")} duration={duration} />
      {figure.highlight?.map((joint) => (
        <AnimatedCircle
          key={joint}
          centers={frames.map(({ point }) => ({
            x: drawingNumber(point[joint].x),
            y: drawingNumber(point[joint].y),
          }))}
          radius={3.5}
          duration={duration}
          style={{ fill: SOFT_TONE, stroke: "none" }}
        />
      ))}
    </>
  );
}

/**
 * The drawing of an exercise: a figure seen from the side, built from joint angles so its limbs keep their length,
 * moving through its poses and back with SMIL (no script, smooth in a server-rendered page). The near limbs are in
 * the foreground (`currentColor`), the far limbs and props in the softer tone (`--middleground`, else the foreground
 * at 45%), where the work is felt marked with soft dots. Visitors who prefer reduced motion (or `animated={false}`)
 * see the key poses still, side by side, with a small arrow between them; a hold (one pose) is always still.
 * `animated` overrides the preference both ways. The server always draws it moving, the same markup every time.
 *
 * @example
 * <MovementFigure figure={squat.figure} title="Chair Squat" className={styles.figure} />
 */
export function MovementFigure({ figure, title, animated, className }: MovementFigureProperties) {
  const reduced = useReducedMotion();
  const titleIdentifier = useId();
  const moving = figure.poses.length > 1 && (animated ?? !reduced);
  const svg = (width: number, children: React.ReactNode) => (
    <svg
      viewBox={`0 0 ${width} 100`}
      role="img"
      aria-labelledby={titleIdentifier}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <title id={titleIdentifier}>{title}</title>
      {children}
    </svg>
  );
  if (moving) {
    const count = figure.poses.length * FRAMES_PER_MOVE;
    const frames = Array.from({ length: count + 1 }, (_, index) => frameOf(figure, figureFrame(figure, index / count)));
    return svg(100, <FigureDrawing figure={figure} frames={frames} />);
  }
  const { poses } = figure;
  return svg(
    100 * poses.length,
    poses
      .map((pose, index) => (
        <g key={index} transform={`translate(${100 * index} 0)`}>
          <FigureDrawing figure={figure} frames={[frameOf(figure, pose)]} />
        </g>
      ))
      .concat(
        poses.slice(1).map((_, index) => {
          const x = 100 * (index + 1);
          return (
            <path
              key={`arrow-${index}`}
              data-figure-arrow="true"
              d={`M${x - 1.5} 6L${x + 1.5} 9L${x - 1.5} 12`}
              strokeWidth={1.5}
              style={SOFT}
            />
          );
        }),
      ),
  );
}
