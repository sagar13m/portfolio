
import portrait from "../assets/profile.jpg";
import { Section } from "../components/Section";
import { about, profile } from "../data/content";

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid items-center gap-8 sm:grid-cols-[minmax(0,1fr)_20rem] sm:gap-10 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-16">
        
        {/* About content */}
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {/* Profile photograph */}
        <div className="reveal-grow order-first w-full max-w-sm self-center sm:order-none sm:max-w-none">
          <div className="group relative overflow-hidden rounded-2xl border border-line shadow-[0_24px_70px_-20px_var(--glow)]">
            <img
              src={portrait}
              alt={profile.name}
              width={1254}
              height={1254}
              loading="lazy"
              className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>

      </div>
    </Section>
  );
}
