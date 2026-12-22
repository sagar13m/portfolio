import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation, profile } from "../data/content";
import { useActiveSection } from "../lib/useActiveSection";
import { useTheme } from "../lib/useTheme";

const sectionIds = navigation.map((item) => item.id);
const iconButton =
  "grid size-11 place-items-center rounded-md text-muted transition-colors hover:text-text";

export function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 64rem)");
    const close = () => setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header className="site sticky top-0 z-40 border-b border-line">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" onClick={() => setOpen(false)} className="font-semibold">
          {profile.displayName}
        </a>
        <div className="flex items-center gap-1">
          <nav aria-label="Primary" className="mr-3 hidden lg:block">
            <ul className="flex gap-6">
              {navigation.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? "location" : undefined}
                    className="relative block py-1 text-base text-muted transition-colors hover:text-text aria-[current]:text-text"
                  >
                    {label}
                    {active === id && <motion.span layoutId="nav-line" className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-accent" />}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            onClick={toggle}
            className={iconButton}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className={`${iconButton} -mr-3 lg:hidden`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-auto bg-bg px-5 pt-3 pb-8 sm:px-8 lg:hidden"
          >
            <ul>
              {navigation.map(({ id, label }, i) => (
                <motion.li key={id} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="border-b border-line">
                  <a href={`#${id}`} onClick={() => setOpen(false)} className="block py-4 text-lg font-medium">
                    {label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
      <div aria-hidden="true" className="scroll-progress absolute inset-x-0 -bottom-px h-0.5 bg-accent" />
    </header>
  );
}
