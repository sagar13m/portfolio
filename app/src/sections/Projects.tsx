
import { ExternalLink, Smartphone } from "lucide-react";

import { GitHubIcon } from "../components/BrandIcons";
import { CaseVisual } from "../components/CaseVisual";
import { Section } from "../components/Section";

import { ProjectGallery } from "../components/ProjectGallery";
import type { GalleryImage } from "../components/ProjectGallery";

import {
  clientProjects,
  personalProjects,
} from "../data/content";

import type { Project } from "../data/content";

import { motion } from "framer-motion";
import { useTilt } from "../lib/useTilt";

// Logos
import splitarcxLogo from "../assets/SplitArcX-Logo.webp";
import adharvaLogo from "../assets/adharva.png";
import blackbeadsLogo from "../assets/blackbeads.png";
import firstcraftLogo from "../assets/firstcraft.png";
import magantixLogo from "../assets/magantix.png";

// SplitArcX screenshots
import splitOverview from "../assets/splitarcx/overview.webp";
import splitVoice from "../assets/splitarcx/voice-input.webp";
import splitReceipt from "../assets/splitarcx/receipt-scan.webp";
import splitGroups from "../assets/splitarcx/groups.webp";
import splitReport from "../assets/splitarcx/monthly-report.webp";

// Knowvia AI screenshots
import knowviaWorkspace from "../assets/knowvia/workspace-1.png";
import knowviaAnswer from "../assets/knowvia/workspace-2.png";
import knowviaLogin from "../assets/knowvia/login.png";

const splitarcxScreenshots: GalleryImage[] = [
  {
    src: splitOverview,
    title: "Financial overview",
    alt: "SplitArcX dashboard and expense overview",
  },
  {
    src: splitVoice,
    title: "AI voice input",
    alt: "SplitArcX natural-language voice expense capture",
  },
  {
    src: splitReceipt,
    title: "AI receipt scanning",
    alt: "SplitArcX AI-powered receipt extraction",
  },
  {
    src: splitGroups,
    title: "Group management",
    alt: "SplitArcX shared expense groups and balances",
  },
  {
    src: splitReport,
    title: "Monthly reports",
    alt: "SplitArcX monthly financial reporting screen",
  },
];

const knowviaScreenshots: GalleryImage[] = [
  {
    src: knowviaWorkspace,
    title: "Knowledge workspace",
    alt: "Knowvia AI document management and conversation workspace",
  },
  {
    src: knowviaAnswer,
    title: "RAG answers and citations",
    alt: "Knowvia AI generated answers with retrieved source references",
  },
  {
    src: knowviaLogin,
    title: "User authentication",
    alt: "Knowvia AI custom authentication interface",
  },
];

const clientLogos: Record<
  string,
  { src: string; fit: string }
> = {
  "Adharva Jewels": {
    src: adharvaLogo,
    fit: "object-contain p-3",
  },
  "Blackbeads.in": {
    src: blackbeadsLogo,
    fit: "object-cover",
  },
  "The First Craft": {
    src: firstcraftLogo,
    fit: "object-contain p-6",
  },
  "Magantix Solutions": {
    src: magantixLogo,
    fit: "object-cover",
  },
};

const link =
  "inline-flex min-h-11 items-center gap-2 font-semibold transition-colors hover:text-accent";

function ProjectCard({
  project,
}: {
  project: Project;
}) {
  const {
    title,
    description,
    media,
    technologies,
    source,
    live,
    store,
    note,
    label,
  } = project;

  const isSplitArcX = media === "splitarcx";
  const isKnowvia = media === "knowvia";

  return (
    <article
      onPointerMove={(e) => { e.currentTarget.style.setProperty("--x", `${e.nativeEvent.offsetX}px`); e.currentTarget.style.setProperty("--y", `${e.nativeEvent.offsetY}px`); }}
      className="card reveal-card flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-surface"
    >
      {/* Animated technical architecture */}
      <div className="aspect-[440/254] overflow-hidden border-b border-line bg-bg">
        <div className="hero-backdrop grid size-full place-items-center">
          <CaseVisual name={media} />
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-6 sm:p-7">
        {/* Project heading */}
        <div className="mb-4 flex items-center gap-4">
          {isSplitArcX && (
            <div className="shrink-0 overflow-hidden rounded-2xl shadow-lg">
              <img
                src={splitarcxLogo}
                alt="SplitArcX logo"
                width={64}
                height={64}
                loading="lazy"
                className="size-16 object-contain"
              />
            </div>
          )}

          <div className="min-w-0">
            <p className="mb-1 text-sm font-medium text-accent">
              {label}
            </p>

            <h3 className="text-2xl font-bold">
              {title}
            </h3>
          </div>
        </div>

        {/* Project description */}
        <p className="leading-relaxed text-muted">
          {description}
        </p>

        {/* Technology stack */}
        <ul
          aria-label="Technologies"
          className="mt-5 flex flex-wrap gap-2"
        >
          {technologies.map((name) => (
            <li
              key={name}
              className="rounded-md bg-band px-3 py-1 text-sm font-medium text-accent"
            >
              {name}
            </li>
          ))}
        </ul>

        {/* SplitArcX screenshot gallery */}
        {isSplitArcX && (
          <ProjectGallery
            title="SplitArcX"
            images={splitarcxScreenshots}
            orientation="portrait"
          />
        )}

        {/* Knowvia AI screenshot gallery */}
        {isKnowvia && (
          <ProjectGallery
            title="Knowvia AI"
            images={knowviaScreenshots}
            orientation="landscape"
          />
        )}

        {/* Attribution and project notes */}
        {note && (
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {note}
          </p>
        )}

        {/* Project links */}
        <div className="links relative z-10 mt-auto flex flex-wrap gap-x-7 gap-y-2 pt-6">
          {source && (
            <a
              href={source}
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              <GitHubIcon />
              Source code

              <span className="sr-only">
                {" "}for {title}
              </span>
            </a>
          )}

          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              <ExternalLink
                aria-hidden="true"
                className="size-5"
              />

              {isKnowvia
                ? "Live demo"
                : "Visit website"}

              <span className="sr-only">
                {" "}for {title}
              </span>
            </a>
          )}

          {store && (
            <a
              href={store}
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              <Smartphone
                aria-hidden="true"
                className="size-5"
              />

              Google Play

              <span className="sr-only">
                {" "}for {title}
              </span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function ClientCard({
  project,
}: {
  project: Project;
}) {
  const logo = clientLogos[project.title];
  const tilt = useTilt();

  return (
    <motion.article
      {...tilt}
      className="card reveal-card group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-surface"
    >
      {/* Client branding */}
      <div className="relative flex h-36 w-full items-center justify-center overflow-hidden border-b border-line bg-white sm:h-40">
        {logo ? (
          <img
            src={logo.src}
            alt={`${project.title} logo`}
            loading="lazy"
            className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${logo.fit}`}
          />
        ) : (
          <span className="text-3xl font-bold text-slate-800">
            {project.title
              .split(/[ .]/)
              .slice(0, 2)
              .map((word) => word[0])
              .join("")
              .toUpperCase()}
          </span>
        )}
      </div>

      {/* Client information */}
      <div className="flex flex-1 flex-col p-5">
        <h4 className="text-xl font-bold tracking-tight">
          {project.title}
        </h4>

        <p className="mt-2 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map(
            (technology) => (
              <li
                key={technology}
                className="rounded-md bg-band px-2.5 py-1 text-xs font-medium text-accent"
              >
                {technology}
              </li>
            )
          )}
        </ul>

        {project.live && (
          <div className="relative z-10 mt-auto pt-4">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex w-full items-center justify-center gap-2 rounded-lg border border-line px-4 py-3 text-sm font-semibold transition-all hover:border-accent hover:bg-accent hover:text-on-accent"
            >
              Visit website

              <ExternalLink
                aria-hidden="true"
                className="size-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              />
            </a>
          </div>
        )}
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      title="Featured projects"
      lede="Independent products and applied AI systems, from frontend development to deployed backend services."
      band
    >
      {/* Personal projects */}
      <div className="grid items-start gap-6 lg:grid-cols-2">
        {personalProjects.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
          />
        ))}
      </div>

      {/* Client projects */}
      <div className="mt-16">
        <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Selected client work
        </h3>

        <p className="mt-3 max-w-2xl text-muted">
          Business websites and e-commerce solutions
          developed for real clients.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {clientProjects.map((project) => (
            <ClientCard
              key={project.title}
              project={project}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
