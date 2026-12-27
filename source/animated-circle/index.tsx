import type { AnimatedCircleProperties } from "@sharadox/training-web-library/animated-circle/type";

/**
 * An SVG circle that moves through its centers forever with SMIL (`cx` and `cy` animated together, linear between
 * frames): the head of a movement figure, or a highlighted joint.
 *
 * @example
 * <AnimatedCircle centers={[{ x: "50", y: "20" }, { x: "60", y: "30" }]} radius={5} duration={2} />
 */
export function AnimatedCircle({ centers, radius, duration, style }: AnimatedCircleProperties) {
  const first = centers[0];
  const animate = (attributeName: "cx" | "cy", values: string[]) => (
    <animate
      attributeName={attributeName}
      values={values.join(";")}
      dur={`${duration}s`}
      repeatCount="indefinite"
      calcMode="linear"
    />
  );
  return (
    <circle cx={first?.x} cy={first?.y} r={radius} style={style}>
      {centers.length > 1 &&
        animate(
          "cx",
          centers.map(({ x }) => x),
        )}
      {centers.length > 1 &&
        animate(
          "cy",
          centers.map(({ y }) => y),
        )}
    </circle>
  );
}
