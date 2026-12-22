import { Check } from "lucide-react";
import { CaseVisual } from "../components/CaseVisual";
import { Section } from "../components/Section";
import { caseStudies } from "../data/content";
import { trackPointer } from "../lib/trackPointer";

export function CaseStudies() {
  return (
    <Section
      id="work"
      title="Engineering work"
      lede="Selected contributions at Dyadic Health. These high-level illustrations do not reveal private application data."
    >
      <div className="space-y-8">
        {caseStudies.map(({ title, description, visual, contributions, technologies }, i) => (
          <article key={title} className="reveal">
            <div onPointerMove={trackPointer} className="card grid overflow-hidden rounded-2xl border border-line bg-surface lg:grid-cols-2">
              <div
                className={`hero-backdrop grid place-items-center border-b border-line bg-band p-4 sm:p-8 lg:border-b-0 ${
                  i % 2 ? "lg:order-last lg:border-l" : "lg:border-r"
                }`}
              >
                <CaseVisual name={visual} />
              </div>
              <div className="p-6 sm:p-9">
                <h3 className="text-2xl font-bold sm:text-3xl">{title}</h3>
                <p className="mt-3 text-muted">{description}</p>
                <h4 className="mt-6 font-semibold">What I worked on</h4>
                <ul className="mt-3 space-y-2">
                  {contributions.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
                <ul aria-label="Technologies" className="mt-7 flex flex-wrap gap-2">
                  {technologies.map((name) => (
                    <li key={name} className="rounded-md bg-band px-3 py-1 text-base font-medium text-accent">
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
