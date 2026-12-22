import type { CSSProperties } from "react";
import { useState } from "react";
import { experience, profile } from "../data/content";

/** Hero visual: a small API client that answers with details from content.ts. */

const endpoints: { path: string; body: Record<string, string | string[]> }[] = [
  {
    path: "/profile",
    body: {
      name: profile.name,
      role: profile.title,
      location: profile.location,
      focus: ["Web", "Mobile", "Cloud APIs", "Applied AI"],
    },
  },
  {
    path: "/experience",
    body: {
      company: experience.company,
      role: experience.role,
      period: experience.period,
      work: experience.areas.map((area) => area.title),
    },
  },
  {
    path: "/projects",
    body: {
      products: ["SplitArcX", "Knowvia AI"],
      stack: "React, Node.js, AWS, Python",
      ai: "OpenAI, RAG, OCR",
    },
  },
  {
    path: "/contact",
    body: {
      email: profile.email,
      linkedin: "gunduboyina-sagar-reddy",
      github: "sagar13m",
      interested_in: ["Full stack", "Frontend", "Mobile", "Applied AI"],
    },
  },
];

/** Colours the keys and string values in one line of formatted JSON. */
function JsonLine({ line }: { line: string }) {
  const [, indent, key = "", rest] = line.match(/^(\s*)("[^"]+": )?(.*)$/)!;
  const [, value, tail] = rest.match(/^(".*")?(.*)$/)!;
  return (
    <>
      {indent}
      <span className="text-accent">{key}</span>
      {value}
      <span className="text-muted">{tail}</span>
    </>
  );
}

export function ApiConsole() {
  const [active, setActive] = useState(0);
  // Plays through the endpoints until the visitor picks one. Hover and focus pause it.
  const [autoplay, setAutoplay] = useState(true);
  const { path, body } = endpoints[active];
  const lines = JSON.stringify(body, null, 2).split("\n");

  return (
    <div className="console w-full overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_30px_90px_-25px_var(--glow)]">
      <p className="border-b border-line px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted">Portfolio console · simulated responses</p>
      <div role="group" aria-label="Choose an endpoint" className="grid grid-cols-2 gap-2 border-b border-line p-4">
        {endpoints.map((endpoint, i) => (
          <button
            key={endpoint.path}
            type="button"
            aria-pressed={i === active}
            onClick={() => {
              setActive(i);
              setAutoplay(false);
            }}
            className="relative min-h-11 overflow-hidden rounded-lg border border-line px-3 text-left font-mono text-[0.8125rem] sm:text-[0.9375rem] transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:font-semibold aria-pressed:text-on-accent"
          >
            {endpoint.path}
            {autoplay && i === active && (
              <span
                aria-hidden="true"
                className="console-timer absolute inset-x-0 bottom-0 h-1 bg-on-accent/50"
                onAnimationEnd={() => setActive((active + 1) % endpoints.length)}
              />
            )}
          </button>
        ))}
      </div>
      <div aria-live={autoplay ? "off" : "polite"} className="p-4 font-mono text-[0.8125rem] sm:text-[0.9375rem] leading-7 sm:p-6">
        <p className="flex flex-wrap justify-between gap-x-4">
          <span>
            <span className="font-semibold text-accent">GET</span>{" "}
            <span
              key={path}
              className="typed inline-block overflow-hidden align-bottom"
              style={{ "--chars": path.length } as CSSProperties}
            >
              {path}
            </span>
          </span>
          <span className="flex items-center gap-2 text-muted">
            <span aria-hidden="true" className="size-2 rounded-full bg-ok" />
            200 OK
          </span>
        </p>
        {/* Keyed by path so the response plays in again for each request.
            The minimum height fits the longest response, so the page never jumps. */}
        <pre key={path} className="mt-3 min-h-[22.75rem] sm:min-h-[21rem] font-mono break-words whitespace-pre-wrap">
          {lines.map((line, i) => (
            <span key={i} className="json-line block" style={{ animationDelay: `${250 + i * 45}ms` }}>
              <JsonLine line={line} />
            </span>
          ))}
        </pre>
      </div>
    </div>
  );
}
