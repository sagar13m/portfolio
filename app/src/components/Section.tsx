import type { ReactNode } from "react";

type Props = { id: string; title: string; lede?: string; band?: boolean; children: ReactNode };

export function Section({ id, title, lede, band, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`overflow-x-clip ${band ? "border-y border-line bg-band" : ""}`}>
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="reveal">
          <h2 id={`${id}-title`} className="section-title text-4xl font-bold tracking-tight sm:text-5xl">
            {title}
          </h2>
          {lede && <p className="mt-4 max-w-2xl text-lg text-muted">{lede}</p>}
        </div>
        <div className="mt-10 sm:mt-12">{children}</div>
      </div>
    </section>
  );
}
