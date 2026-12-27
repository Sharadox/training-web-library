import { act, cleanup, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";
import { MovementFigure } from "@sharadox/training-web-library/movement-figure";
import type { MovementFigure as Figure, Pose } from "@sharadox/training-web-library/movement-figure/type";

const STANDING: Pose = {
  hip: { x: 50, y: 54 },
  torso: 180,
  head: 180,
  arm: { near: { upper: 0, lower: 0 }, far: { upper: 0, lower: 0 } },
  leg: { near: { upper: 0, lower: 0, foot: 90 }, far: { upper: 0, lower: 0, foot: 90 } },
};
const SQUAT: Pose = {
  hip: { x: 44, y: 70 },
  torso: 150,
  head: 170,
  arm: { near: { upper: 90, lower: 90 }, far: { upper: 90, lower: 90 } },
  leg: { near: { upper: 80, lower: -20, foot: 90 }, far: { upper: 80, lower: -20, foot: 90 } },
};
const FIGURE: Figure = {
  poses: [STANDING, SQUAT],
  duration: 3,
  facing: "right",
  props: [{ kind: "floor" }, { kind: "towel", from: "near-hand", to: { x: 90, y: 30 } }],
  highlight: ["near-knee", "hip"],
};

const stubPreference = (matches: boolean) => {
  let listener = () => {};
  const query = {
    matches,
    addEventListener: (_: string, next: () => void) => (listener = next),
    removeEventListener: () => {},
  };
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => query),
  );
  return (next: boolean) => {
    query.matches = next;
    listener();
  };
};

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("animates the repetition with SMIL: one path per limb, the head and the highlights, every frame the same shape", () => {
  stubPreference(false);
  const { container } = render(<MovementFigure figure={FIGURE} title="Squat" className="figure" />);
  const svg = screen.getByRole("img", { name: "Squat" });
  expect(svg.getAttribute("viewBox")).toBe("0 0 100 100");
  expect(svg.getAttribute("class")).toBe("figure");
  expect(svg.querySelector("title")?.textContent).toBe("Squat");
  const limbs = [...container.querySelectorAll("path > animate")].map(
    (animate) => animate.getAttribute("values") ?? "",
  );
  // The towel, then far leg, far arm, torso, near leg, near arm.
  expect(limbs).toHaveLength(6);
  for (const values of limbs) {
    const frames = values.split(";");
    expect(frames).toHaveLength(2 * 12 + 1);
    expect(frames[0]).toBe(frames.at(-1));
    const shape = (frame: string) => frame.replace(/[-\d. ]+/g, "#");
    expect(new Set(frames.map(shape)).size).toBe(1);
  }
  const circles = container.querySelectorAll("circle");
  expect(circles).toHaveLength(3);
  expect(circles[0]?.getAttribute("cy")).toBe("20");
  expect(circles[1]?.getAttribute("cy")).toBe("72");
  expect(container.querySelector("animate")?.getAttribute("dur")).toBe("3s");
});

test("renders the same markup every time, animated on the server", () => {
  stubPreference(true);
  const first = renderToStaticMarkup(<MovementFigure figure={FIGURE} title="Squat" />);
  expect(renderToStaticMarkup(<MovementFigure figure={FIGURE} title="Squat" />)).toBe(first);
  expect(first).toContain("<animate");
});

test("draws the poses still, side by side with an arrow between, when motion is reduced", () => {
  const change = stubPreference(true);
  const { container } = render(<MovementFigure figure={FIGURE} title="Squat" />);
  const svg = screen.getByRole("img", { name: "Squat" });
  expect(svg.getAttribute("viewBox")).toBe("0 0 200 100");
  expect(container.querySelector("animate")).toBeNull();
  const panels = svg.querySelectorAll(":scope > g");
  expect(panels).toHaveLength(2);
  expect(panels[1]?.getAttribute("transform")).toBe("translate(100 0)");
  expect(container.querySelectorAll('[data-figure-arrow="true"]')).toHaveLength(1);
  act(() => change(false));
  expect(svg.getAttribute("viewBox")).toBe("0 0 100 100");
});

test("the animated property overrides the preference both ways", () => {
  stubPreference(true);
  const { rerender } = render(<MovementFigure figure={FIGURE} title="Squat" animated />);
  expect(screen.getByRole("img").getAttribute("viewBox")).toBe("0 0 100 100");
  stubPreference(false);
  rerender(<MovementFigure figure={FIGURE} title="Squat" animated={false} />);
  expect(screen.getByRole("img").getAttribute("viewBox")).toBe("0 0 200 100");
});

test("a hold (one pose) is drawn still in one square, facing left mirrored", () => {
  stubPreference(false);
  const { container } = render(
    <MovementFigure figure={{ ...FIGURE, poses: [STANDING], facing: "left", highlight: undefined }} title="Stand" />,
  );
  expect(screen.getByRole("img").getAttribute("viewBox")).toBe("0 0 100 100");
  expect(container.querySelector("animate")).toBeNull();
  expect(container.querySelector('[data-figure-arrow="true"]')).toBeNull();
  expect(container.querySelectorAll("circle")).toHaveLength(1);
  expect(container.innerHTML).toContain("M50 54L50 72L50 90L44 90");
});
