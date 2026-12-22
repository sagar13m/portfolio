import { useState } from "react";
import { Section } from "../components/Section";
import { SkillOrbit } from "../components/SkillOrbit";
import { TechIcon } from "../components/TechIcon";
import { levels, skillGroups } from "../data/content";
import type { Level, Skill } from "../data/content";

// Some skills belong to several groups; list each one once.
const skills: Skill[] = [
  ...new Map(skillGroups.flatMap((group) => group.skills).map((skill) => [skill.name, skill])).values(),
];
const levelKeys = Object.keys(levels) as Level[];
const ringStyle: Record<Level, string> = {
  work: "border-solid",
  projects: "border-dashed",
  academic: "border-dotted",
};

export function Skills() {
  const [group, setGroup] = useState<string | null>(null);
  const [level, setLevel] = useState<Level | null>(null);
  const [active, setActive] = useState<Skill | null>(null);

  const groupSkills = skillGroups.find(({ title }) => title === group)?.skills;
  const inGroup = (skill: Skill) => !groupSkills || groupSkills.some(({ name }) => name === skill.name);
  const isLit = (skill: Skill) => inGroup(skill) && (!level || skill.level === level);

  return (
    <Section
      id="skills"
      title="Skills"
      lede="Explore technologies by how I have used them. Select an area to highlight the relevant skills; the orbit shows selected tools."
    >
      <div role="group" aria-label="Highlight an area" className="filters mb-10 flex flex-wrap gap-2">
        {[null, ...skillGroups.map(({ title }) => title)].map((title) => (
          <button
            key={title ?? "all"}
            type="button"
            aria-pressed={group === title}
            onClick={() => setGroup(title)}
            className="min-h-11 rounded-lg border border-line bg-surface px-4 font-medium transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
          >
            {title ?? "All skills"}
          </button>
        ))}
      </div>

      <div className="grid items-start gap-x-14 gap-y-10 lg:grid-cols-2">
        <div className="reveal-grow">
          <SkillOrbit skills={skills} active={active} isLit={isLit} onActivate={setActive} />
        </div>
        <div className="space-y-8">
          {levelKeys.map((key) => (
            <div key={key} onPointerEnter={() => setLevel(key)} onPointerLeave={() => setLevel(null)}>
              <h3 className="flex items-center gap-3 text-xl font-semibold">
                <span aria-hidden="true" className={`size-5 rounded-full border-2 border-accent ${ringStyle[key]}`} />
                {levels[key]}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {skills
                  .filter((skill) => skill.level === key)
                  .map((skill) => (
                    <li
                      key={skill.name}
                      onPointerEnter={() => setActive(skill)}
                      onPointerLeave={() => setActive(null)}
                      className={`flex items-center gap-2 rounded-lg border bg-surface px-3 py-1.5 text-base transition ${
                        active?.name === skill.name ? "border-accent" : "border-line"
                      } ${inGroup(skill) ? "" : "opacity-30"}`}
                    >
                      <TechIcon name={skill.name} className="size-4.5" />
                      {skill.name}
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
