import { render } from "@testing-library/react";
import { expect, test } from "vitest";
import { AnimatedPath } from "@sharadox/training-web-library/animated-path";

test("draws the first frame and animates through every frame when there are several", () => {
  const { container } = render(
    <svg>
      <AnimatedPath frames={["M0 0L1 1", "M0 0L2 2"]} duration={3} style={{ stroke: "red" }} />
    </svg>,
  );
  const path = container.querySelector("path");
  expect(path?.getAttribute("d")).toBe("M0 0L1 1");
  expect(path?.getAttribute("style")).toContain("stroke: red");
  const animate = container.querySelector("animate");
  expect(animate?.getAttribute("attributeName")).toBe("d");
  expect(animate?.getAttribute("values")).toBe("M0 0L1 1;M0 0L2 2");
  expect(animate?.getAttribute("dur")).toBe("3s");
  expect(animate?.getAttribute("repeatCount")).toBe("indefinite");
  expect(animate?.getAttribute("calcMode")).toBe("linear");
});

test("a single frame is drawn still", () => {
  const { container } = render(
    <svg>
      <AnimatedPath frames={["M0 0L1 1"]} duration={3} />
    </svg>,
  );
  expect(container.querySelector("path")?.getAttribute("d")).toBe("M0 0L1 1");
  expect(container.querySelector("animate")).toBeNull();
});
