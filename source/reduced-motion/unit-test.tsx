import { act, renderHook } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";
import { useReducedMotion } from "@sharadox/training-web-library/reduced-motion";

type Listener = () => void;
const stubPreference = (initial: boolean) => {
  const listeners = new Set<Listener>();
  const query = {
    matches: initial,
    addEventListener: (_: string, listener: Listener) => listeners.add(listener),
    removeEventListener: (_: string, listener: Listener) => listeners.delete(listener),
  };
  const matchMedia = vi.fn(() => query);
  vi.stubGlobal("matchMedia", matchMedia);
  return {
    matchMedia,
    listeners,
    change: (matches: boolean) => {
      query.matches = matches;
      for (const listener of listeners) listener();
    },
  };
};

afterEach(() => {
  vi.unstubAllGlobals();
});

test("follows the visitor's reduced motion preference as it changes", () => {
  const preference = stubPreference(false);
  const { result, unmount } = renderHook(() => useReducedMotion());
  expect(result.current).toBe(false);
  expect(preference.matchMedia).toHaveBeenCalledWith("(prefers-reduced-motion: reduce)");
  act(() => preference.change(true));
  expect(result.current).toBe(true);
  unmount();
  expect(preference.listeners.size).toBe(0);
});

test("is false on the server and where the browser can't tell", () => {
  stubPreference(true);
  function Probe() {
    return <span>{String(useReducedMotion())}</span>;
  }
  expect(renderToString(<Probe />)).toBe("<span>false</span>");
  vi.stubGlobal("matchMedia", undefined);
  const { result, unmount } = renderHook(() => useReducedMotion());
  expect(result.current).toBe(false);
  unmount();
});
