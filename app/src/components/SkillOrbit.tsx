import type { CSSProperties } from "react";
import type { Level, Skill } from "../data/content";
import { levels } from "../data/content";
import { TechIcon } from "./TechIcon";

// Abstract skills stay in the written list; the orbit shows recognisable tools.
const listOnly = new Set([
  "REST API development", "API integration", "LLM integration", "Voice transcription",
  "OCR", "RAG", "Embeddings", "Hybrid search", "API Gateway", "Cognito", "S3",
  "Lightsail", "EAS", "Razorpay", "Express.js", "Material UI",
  "DynamoDB", "pgvector", "Postman", "Selenium", "WooCommerce", "WordPress",
]);

// Radius in % of the orbit's width, and seconds per turn
const rings: { level: Level; radius: number; duration: number }[] = [
  { level: "work", radius: 23, duration: 70 },
  { level: "projects", radius: 34.5, duration: 95 },
  { level: "academic", radius: 45.5, duration: 120 },
];

type Props = {
  skills: Skill[];
  active: Skill | null;
  isLit: (skill: Skill) => boolean;
  onActivate: (skill: Skill | null) => void;
};

/** Decorative: every skill is also listed as text next to it. */
export function SkillOrbit({ skills, active, isLit, onActivate }: Props) {
  return (
    <div aria-hidden="true" className="orbit relative mx-auto aspect-square w-full max-w-[35rem]">
      <div className="absolute inset-[35%] z-10 grid place-items-center rounded-full bg-accent p-2 text-center text-on-accent shadow-[0_0_5rem_var(--glow)]">
        <div>
          <p className="text-[3.5cqw] leading-tight font-bold">{active ? active.name : "Full Stack"}</p>
          <p className="mt-1 text-[2.4cqw] leading-tight font-medium">{active ? levels[active.level] : "Applied AI"}</p>
        </div>
      </div>
      {rings.map(({ level, radius, duration }, ringIndex) => {
        const items = skills.filter((skill) => skill.level === level && !listOnly.has(skill.name)).slice(0, level === "work" ? 12 : 16);
        const lit = items.some(isLit);
        return (
          <div
            key={level}
            className={`orbit-ring pointer-events-none absolute rounded-full border-2 transition-colors duration-300 ${
              lit ? "border-accent/45" : "border-line"
            } ${level === "projects" ? "border-dashed" : level === "academic" ? "border-dotted" : ""}`}
            style={
              {
                inset: `${50 - radius}%`,
                "--turn": `${duration}s`,
                "--direction": ringIndex % 2 ? "reverse" : "normal",
                "--counter": ringIndex % 2 ? "normal" : "reverse",
                "--radius": `${radius}cqw`,
              } as CSSProperties
            }
          >
            {items.map((skill, i) => (
              <div
                key={skill.name}
                className="orbit-slot"
                style={{ "--angle": `${(360 / items.length) * i}deg` } as CSSProperties}
              >
                <div
                  onPointerEnter={() => onActivate(skill)}
                  onPointerLeave={() => onActivate(null)}
                  className={`orbit-node pointer-events-auto grid size-full place-items-center rounded-full border bg-surface ${
                    active?.name === skill.name ? "border-accent" : "border-line"
                  }`}
                  style={{
                    opacity: isLit(skill) ? 1 : 0.2,
                    scale: active?.name === skill.name ? "1.35" : "1",
                  }}
                >
                  <TechIcon name={skill.name} className="size-1/2" />
                </div>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
