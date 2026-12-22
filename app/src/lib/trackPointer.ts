import type { PointerEvent } from "react";

/** Exposes the pointer position to CSS as --x and --y on the hovered element. */
export function trackPointer(event: PointerEvent<HTMLElement>) {
  const { left, top } = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--x", `${event.clientX - left}px`);
  event.currentTarget.style.setProperty("--y", `${event.clientY - top}px`);
}
