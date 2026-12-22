import { ArrowDown, Download } from "lucide-react";
import { AnimatedName } from "../components/AnimatedName";
import { ApiConsole } from "../components/ApiConsole";
import { SocialLinks } from "../components/SocialLinks";
import { TechIcon } from "../components/TechIcon";
import { TypedTitle } from "../components/TypedTitle";
import { coreStack, profile } from "../data/content";
import { trackPointer } from "../lib/trackPointer";

const button =
  "btn inline-flex min-h-13 items-center justify-center gap-2 rounded-lg px-6 font-semibold transition";

export function Hero() {
  return (
    <section
      id="top"
      onPointerMove={trackPointer}
      className="relative isolate flex overflow-hidden scroll-mt-16 flex-col border-b border-line lg:min-h-[calc(100svh-4rem)]"
    >
      <div aria-hidden="true" className="hero-light hero-light-warm absolute -z-10" />
      <div aria-hidden="true" className="hero-light hero-light-cool absolute -z-10" />
      <div aria-hidden="true" className="hero-dots absolute inset-0 -z-10" />
      <div aria-hidden="true" className="hero-spot absolute inset-0 -z-10" />

      <div className="mx-auto grid grid-cols-[minmax(0,1fr)] w-full max-w-6xl flex-1 items-center gap-14 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:py-12">
        <div>
          <p className="rise mb-5 flex items-center gap-2 text-sm font-medium text-accent"><span className="size-2 shrink-0 rounded-full bg-ok" aria-hidden="true" />{profile.availability}</p>
          <AnimatedName name={profile.name} />
          <TypedTitle title={profile.title} />
          <p style={{ animationDelay: "350ms" }} className="rise mt-4 max-w-xl text-xl leading-snug font-medium sm:text-2xl">{profile.tagline}</p>
          <p style={{ animationDelay: "450ms" }} className="rise mt-4 max-w-xl text-muted">{profile.intro}</p>
          <div style={{ animationDelay: "550ms" }} className="actions rise mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className={`${button} btn-primary bg-accent text-on-accent shadow-[0_10px_40px_-8px_var(--glow)] hover:brightness-110`}
            >
              Explore projects
              <ArrowDown aria-hidden="true" className="size-5" />
            </a>
            <a
              href={profile.resume}
              download
              className={`${button} border border-line bg-surface hover:border-accent`}
            >
              <Download aria-hidden="true" className="size-5" />
              Download resume
            </a>
          </div>
          <div style={{ animationDelay: "650ms" }} className="rise mt-5">
            <SocialLinks />
          </div>
        </div>
        <div className="rise" style={{ animationDelay: "400ms" }}>
          <ApiConsole />
        </div>
      </div>

      <ul
        aria-label="Core technologies"
        className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-8 gap-y-4 px-5 pb-10 font-medium sm:px-8 lg:justify-between"
      >
        {coreStack.map((name, i) => (
          <li key={name} style={{ animationDelay: `${700 + i * 70}ms` }} className="rise flex items-center gap-2.5">
            <TechIcon name={name} className="size-6" />
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}
