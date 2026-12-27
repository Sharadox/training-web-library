import { AnimatedPath } from "@sharadox/training-web-library/animated-path";
import { drawingNumber } from "@sharadox/training-web-library/drawing-number";
import type { FigurePropProperties } from "@sharadox/training-web-library/figure-prop/type";
import { SOFT_TONE } from "@sharadox/training-web-library/figure-tone";

/** The floor's height in the drawing. */
const FLOOR = 90;
const STYLE = { stroke: SOFT_TONE };

/**
 * One thing around a movement figure, in the softer tone: the floor (y 90), a wall, a door's edge (with its handle),
 * a table, a chair (its back behind the figure), a step, a towel (from the near hand, moving with it) or a path (a
 * dashed arrow showing where the body travels). Drawn inside the figure's SVG, behind the figure.
 *
 * @example
 * <FigureProp prop={{ kind: "wall", x: 80 }} facing="right" towel={[]} duration={2} />
 */
export function FigureProp({ prop, facing, towel, duration }: FigurePropProperties) {
  switch (prop.kind) {
    case "floor":
      return <path d={`M0 ${FLOOR}H100`} style={STYLE} />;
    case "wall":
      return <path d={`M${prop.x} ${FLOOR}V4`} style={STYLE} />;
    case "door":
      return (
        <>
          <path d={`M${prop.x} ${FLOOR}V12`} style={STYLE} />
          <path d={`M${prop.x} 52h-3`} style={STYLE} />
        </>
      );
    case "step":
      return <path d={`M${prop.x} ${FLOOR}V${FLOOR - prop.height}H${prop.x + prop.width}V${FLOOR}`} style={STYLE} />;
    case "table": {
      const top = FLOOR - prop.height;
      const right = prop.x + prop.width;
      return (
        <>
          <path d={`M${prop.x} ${top}H${right}`} style={STYLE} />
          <path d={`M${prop.x + 2} ${top}V${FLOOR}M${right - 2} ${top}V${FLOOR}`} style={STYLE} />
        </>
      );
    }
    case "chair": {
      const back = facing === "right" ? prop.x : prop.x + 14;
      return (
        <>
          <path d={`M${prop.x} 70H${prop.x + 14}`} style={STYLE} />
          <path d={`M${prop.x + 1} 70V${FLOOR}M${prop.x + 13} 70V${FLOOR}`} style={STYLE} />
          <path d={`M${back} 70V50`} style={STYLE} />
        </>
      );
    }
    case "towel":
      return <AnimatedPath frames={towel} duration={duration} style={STYLE} />;
    case "path": {
      const { from, to } = prop;
      const angle = Math.atan2(to.y - from.y, to.x - from.x);
      const wing = (turn: number) => {
        const x = to.x - 4 * Math.cos(angle + turn);
        const y = to.y - 4 * Math.sin(angle + turn);
        return `${drawingNumber(x)} ${drawingNumber(y)}`;
      };
      return (
        <>
          <path d={`M${from.x} ${from.y}L${to.x} ${to.y}`} strokeDasharray="2 3" style={STYLE} />
          <path d={`M${wing(-Math.PI / 6)}L${to.x} ${to.y}L${wing(Math.PI / 6)}`} style={STYLE} />
        </>
      );
    }
  }
}
