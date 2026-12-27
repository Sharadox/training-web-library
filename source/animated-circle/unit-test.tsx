import { render } from "@testing-library/react";
import { expect, test } from "vitest";
import { AnimatedCircle } from "@sharadox/training-web-library/animated-circle";

test("places the circle on the first center and moves it through every center", () => {
  const { container } = render(
    <svg>
      <AnimatedCircle
        centers={[
          { x: "1", y: "2" },
          { x: "3", y: "4" },
        ]}
        radius={5}
        duration={2}
      />
    </svg>,
  );
  const circle = container.querySelector("circle");
  expect(circle?.getAttribute("cx")).toBe("1");
  expect(circle?.getAttribute("cy")).toBe("2");
  expect(circle?.getAttribute("r")).toBe("5");
  const [x, y] = container.querySelectorAll("animate");
  expect(x?.getAttribute("attributeName")).toBe("cx");
  expect(x?.getAttribute("values")).toBe("1;3");
  expect(y?.getAttribute("attributeName")).toBe("cy");
  expect(y?.getAttribute("values")).toBe("2;4");
  expect(y?.getAttribute("dur")).toBe("2s");
});

test("one center is drawn still", () => {
  const { container } = render(
    <svg>
      <AnimatedCircle centers={[{ x: "1", y: "2" }]} radius={5} duration={2} />
    </svg>,
  );
  expect(container.querySelector("animate")).toBeNull();
});
