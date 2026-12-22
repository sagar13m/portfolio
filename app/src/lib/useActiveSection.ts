import { useEffect, useState } from "react";

/** Returns the id of the section currently under the header. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const { scrollHeight } = document.documentElement;
      const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= scrollHeight - 2;
      const current = ids.findLast((id) => {
        const section = document.getElementById(id);
        return section !== null && section.getBoundingClientRect().top <= 140;
      });
      setActive(atBottom ? ids[ids.length - 1] : (current ?? null));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [ids]);

  return active;
}
