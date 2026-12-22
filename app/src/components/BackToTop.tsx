import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const update = () => setShow(window.scrollY > 600);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <a href="#top" aria-label="Back to top" data-show={show}
      className="to-top fixed right-4 z-30 grid size-12 place-items-center rounded-full bg-accent text-on-accent shadow-lg">
      <ArrowUp aria-hidden="true" className="size-5" />
    </a>
  );
}
