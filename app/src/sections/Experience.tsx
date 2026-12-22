import { CloudCog, Database, ServerCog, UsersRound } from "lucide-react";
import { Section } from "../components/Section";
import { currentExperience, experience, internship } from "../data/content";
import { trackPointer } from "../lib/trackPointer";

// Same order as experience.areas
const icons = [ServerCog, UsersRound, Database, CloudCog];

export function Experience() {
  const { role, company, period, location, summary, areas } = experience;
  return (
    <Section id="experience" title="Experience" band>
      <article className="relative border-l-2 border-line pl-6 sm:pl-10">
        <span aria-hidden="true" className="timeline absolute inset-y-0 -left-0.5 w-0.5 bg-accent" />
        <span aria-hidden="true" className="absolute top-2 -left-[9px] size-4 rounded-full border-4 border-band bg-accent" />
        {[...currentExperience].reverse().map(item => (
          <div key={item.company} className="reveal relative mb-14">
            <span aria-hidden="true" className="absolute top-2.5 -left-[33px] size-4 rounded-full border-4 border-band bg-accent sm:-left-[49px]" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
              <h3 className="text-2xl font-bold">{item.role}, {item.company}</h3>
              <p className="text-muted">{item.period}</p>
            </div>
            <p className="text-muted">{item.location}</p>
            <ul className="mt-4 max-w-3xl list-disc space-y-1.5 pl-5 text-muted marker:text-accent">
              {item.points.map(point => <li key={point}>{point}</li>)}
            </ul>
          </div>
        ))}
        <div className="relative">
        <span aria-hidden="true" className="absolute top-2.5 -left-[33px] size-4 rounded-full border-4 border-band bg-accent sm:-left-[49px]" />
        </div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
          <h3 className="text-2xl font-bold sm:text-3xl">
            {role}, {company}
          </h3>
          <p className="text-muted">{period}</p>
        </div>
        <p className="text-muted">{location}</p>
        <p className="mt-4 max-w-2xl text-lg">{summary}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {areas.map(({ title, points }, i) => {
            const Icon = icons[i] ?? ServerCog;
            return (
            <div key={title} onPointerMove={trackPointer} className="card reveal-card rounded-xl border border-line bg-surface p-6">
              <Icon aria-hidden="true" className="mb-4 size-8 text-accent" strokeWidth={1.6} />
              <h4 className="text-lg font-semibold">{title}</h4>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-muted marker:text-accent">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            );
          })}
        </div>
        <div className="reveal relative mt-14">
          <span
            aria-hidden="true"
            className="absolute top-2.5 -left-[33px] size-4 rounded-full border-4 border-band bg-accent sm:-left-[49px]"
          />
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
            <h3 className="text-2xl font-bold">
              {internship.role}, {internship.company}
            </h3>
            <p className="text-muted">{internship.period}</p>
          </div>
          <p className="text-muted">{internship.location}</p>
          <ul className="mt-4 max-w-3xl list-disc space-y-1.5 pl-5 text-muted marker:text-accent">
            {internship.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </article>
    </Section>
  );
}
