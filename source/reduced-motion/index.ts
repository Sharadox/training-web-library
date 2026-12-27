"use client";
import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

const query = () => (typeof window.matchMedia === "function" ? window.matchMedia(QUERY) : undefined);

function subscribe(onChange: () => void) {
  const list = query();
  list?.addEventListener("change", onChange);
  return () => list?.removeEventListener("change", onChange);
}

/**
 * Whether the visitor asked for less motion (`prefers-reduced-motion: reduce`), kept up to date when it changes.
 * Always false on the server and in the first render that hydrates it, so the server's markup is the same for
 * everyone; the browser switches right after.
 *
 * @example
 * const still = useReducedMotion();
 */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => query()?.matches ?? false,
    () => false,
  );
}
