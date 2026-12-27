import { render } from "@testing-library/react";
import { expect, test } from "vitest";
import type { Prop } from "@sharadox/training-web-library/movement-figure/type";
import { FigureProp } from "@sharadox/training-web-library/figure-prop";

const draw = (prop: Prop, facing: "right" | "left" = "right", towel: readonly string[] = ["M1 1L2 2"]) => {
  const { container } = render(
    <svg>
      <FigureProp prop={prop} facing={facing} towel={towel} duration={2} />
    </svg>,
  );
  return container;
};
const paths = (container: HTMLElement) => [...container.querySelectorAll("path")].map((path) => path.getAttribute("d"));

test("draws the floor, a wall, a door, a step and a table in the softer tone", () => {
  const floor = draw({ kind: "floor" });
  expect(paths(floor)).toEqual(["M0 90H100"]);
  expect(floor.querySelector("path")?.getAttribute("style")).toContain("--middleground");
  expect(paths(draw({ kind: "wall", x: 80 }))).toEqual(["M80 90V4"]);
  expect(paths(draw({ kind: "door", x: 70 }))).toEqual(["M70 90V12", "M70 52h-3"]);
  expect(paths(draw({ kind: "step", x: 60, width: 20, height: 8 }))).toEqual(["M60 90V82H80V90"]);
  expect(paths(draw({ kind: "table", x: 55, width: 30, height: 30 }))).toEqual(["M55 60H85", "M57 60V90M83 60V90"]);
});

test("draws a chair with its back behind the figure, whichever way it faces", () => {
  expect(paths(draw({ kind: "chair", x: 30 }))).toEqual(["M30 70H44", "M31 70V90M43 70V90", "M30 70V50"]);
  expect(paths(draw({ kind: "chair", x: 30 }, "left"))).toEqual(["M30 70H44", "M31 70V90M43 70V90", "M44 70V50"]);
});

test("draws the towel from the hand's frames, and a path as a dashed arrow", () => {
  const towel = draw({ kind: "towel", from: "near-hand", to: { x: 90, y: 40 } }, "right", ["M1 1L90 40", "M2 2L90 40"]);
  expect(paths(towel)).toEqual(["M1 1L90 40"]);
  expect(towel.querySelector("animate")?.getAttribute("values")).toBe("M1 1L90 40;M2 2L90 40");
  const arrow = draw({ kind: "path", from: { x: 10, y: 50 }, to: { x: 30, y: 50 } });
  const [line, head] = paths(arrow);
  expect(line).toBe("M10 50L30 50");
  expect(head).toBe("M26.54 52L30 50L26.54 48");
  expect(arrow.querySelector("path")?.getAttribute("stroke-dasharray")).toBe("2 3");
});
