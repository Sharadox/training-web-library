import type { AnimatedPathProperties } from "@sharadox/training-web-library/animated-path/type";

/**
 * An SVG path that moves through its frames forever with SMIL (`<animate attributeName="d">`, linear between frames):
 * no script runs, and it plays in a server-rendered page too. Every frame must have the same commands.
 *
 * @example
 * <AnimatedPath frames={["M0 0L10 10", "M0 0L10 0"]} duration={2} />
 */
export function AnimatedPath({ frames, duration, style }: AnimatedPathProperties) {
  return (
    <path d={frames[0]} style={style}>
      {frames.length > 1 && (
        <animate
          attributeName="d"
          values={frames.join(";")}
          dur={`${duration}s`}
          repeatCount="indefinite"
          calcMode="linear"
        />
      )}
    </path>
  );
}
