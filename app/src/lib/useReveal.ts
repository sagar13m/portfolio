import { animate, inView } from "framer-motion";
import { useEffect } from "react";

/** Springs cards in on scroll. The pre-rendered page stays readable without JavaScript. */
export function useReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stops = [...document.querySelectorAll<HTMLElement>(".reveal, .reveal-card, .reveal-grow")]
      .filter((el) => el.getBoundingClientRect().top > window.innerHeight)
      .map((el) => {
        el.style.opacity = "0";
        return inView(el, () => {
          animate(el, { opacity: [0, 1], y: [48, 0], scale: [0.95, 1] }, { type: "spring", bounce: 0.25, duration: 0.9 });
        }, { amount: 0.12 });
      });
    return () => stops.forEach((stop) => stop());
  }, []);
}
