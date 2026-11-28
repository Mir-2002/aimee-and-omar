"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/** Current time in whole seconds on the client (ticks every second); null during server render. */
export function useNowSeconds(): number | null {
  return useSyncExternalStore(
    (onChange) => {
      const id = setInterval(onChange, 1000);
      return () => clearInterval(id);
    },
    () => Math.floor(Date.now() / 1000),
    () => null,
  );
}

/** Whether the page is scrolled past `offset` pixels. */
export function useScrolled(offset = 24): boolean {
  return useSyncExternalStore(
    (onChange) => {
      window.addEventListener("scroll", onChange, { passive: true });
      return () => window.removeEventListener("scroll", onChange);
    },
    () => window.scrollY > offset,
    () => false,
  );
}

/** A value computed once on the client; `serverValue` while server rendering. */
export function useClientOnly<T>(compute: () => T, serverValue: T): T {
  return useSyncExternalStore(noopSubscribe, compute, () => serverValue);
}
