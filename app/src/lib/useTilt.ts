import { useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { PointerEvent } from "react";
import { trackPointer } from "./trackPointer";

/** Tilts a card toward a mouse pointer. Touch and reduced motion leave it flat. */
export function useTilt() {
  const reduced = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const transform = useMotionTemplate`perspective(900px) rotateX(${x}deg) rotateY(${y}deg)`;
  return {
    style: { transform },
    onPointerMove(event: PointerEvent<HTMLElement>) {
      trackPointer(event);
      if (reduced || event.pointerType !== "mouse") return;
      const box = event.currentTarget.getBoundingClientRect();
      x.set(((event.clientY - box.top) / box.height - 0.5) * -5);
      y.set(((event.clientX - box.left) / box.width - 0.5) * 5);
    },
    onPointerLeave() { x.set(0); y.set(0); },
  };
}
