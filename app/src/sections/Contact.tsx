import { ArrowUpRight, Mail } from "lucide-react";
import { useState, type ReactNode } from "react";
import { GitHubIcon, LinkedInIcon } from "../components/BrandIcons";
import { profile } from "../data/content";

type RowProps = { icon: ReactNode; label: string; value: string; href: string };

function Row({ icon, label, value, href }: RowProps) {
  const content = (
    <>
      {icon}
      <span className="min-w-0 flex-1">
        <span className="block text-lg font-bold">{label}</span>
        <span className="block [overflow-wrap:anywhere]">{value}</span>
      </span>
    </>
  );
  return (
    <a
      href={href}
      {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
      className="group flex items-center gap-4 py-4 focus-visible:outline-on-accent"
    >
      {content}
      <ArrowUpRight
        aria-hidden="true"
        className="size-6 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  );
}

export function Contact() {
  const { email, linkedin, github } = profile;
  const [status, setStatus] = useState("Copy email address");
  const copy = () =>
    navigator.clipboard.writeText(email).then(
      () => setStatus("Email address copied"),
      () => setStatus("Copy failed. Select the address instead"),
    );
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="reveal-grow grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-8 rounded-3xl bg-accent p-5 text-on-accent sm:p-14 md:grid-cols-2">
        <div>
          <h2 id="contact-title" className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            Get in touch
          </h2>
          <p className="mt-5 max-w-lg text-lg font-medium">
            I’m open to full stack, frontend, mobile, applied AI and Forward Deployed Engineer roles. Available to join immediately and open to relocation across India.
          </p>
          <button type="button" onClick={copy} aria-live="polite"
            className="btn mt-6 min-h-12 rounded-lg bg-on-accent px-6 font-semibold text-accent transition">
            {status}
          </button>
        </div>
        <div className="min-w-0 divide-y divide-on-accent/25 self-center">
          <Row
            icon={<Mail aria-hidden="true" className="size-7" />}
            label="Email"
            value={email}
            href={`mailto:${email}`}
          />
          <Row icon={<LinkedInIcon className="size-7" />} label="LinkedIn" value="Send me a message" href={linkedin} />
          <Row icon={<GitHubIcon className="size-7" />} label="GitHub" value="sagar13m" href={github} />
        </div>
      </div>
    </section>
  );
}
