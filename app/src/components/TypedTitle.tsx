import { useEffect, useState } from "react";

const START_DELAY = 1300; // after the name has landed
const TYPE = 55;
const ERASE = 28;
const HOLD = 1100;

/**
 * Types each role in turn, then finishes on the complete title and stops.
 * Without JavaScript, or with reduced motion, the complete title is shown.
 */
export function TypedTitle({ title }: { title: string }) {
  const [text, setText] = useState(title);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    async function play() {
      setText("");
      setTyping(true);
      await wait(START_DELAY);
      for (const phrase of [...title.split(" | "), title]) {
        for (let i = 1; i <= phrase.length && !cancelled; i++) {
          setText(phrase.slice(0, i));
          await wait(TYPE);
        }
        if (cancelled || phrase === title) break;
        await wait(HOLD);
        for (let i = phrase.length - 1; i >= 0 && !cancelled; i--) {
          setText(phrase.slice(0, i));
          await wait(ERASE);
        }
      }
      if (!cancelled) setTyping(false);
    }

    void play();
    return () => {
      cancelled = true;
    };
  }, [title]);

  return (
    <p className="mt-6 grid text-lg font-semibold text-accent sm:text-2xl">
      <span className="sr-only">{title}</span>
      {/* Reserves the final size so nothing below moves while typing */}
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {title}
      </span>
      <span aria-hidden="true" className="title-in col-start-1 row-start-1">
        {text}
        {typing && <span className="caret" />}
      </span>
    </p>
  );
}
