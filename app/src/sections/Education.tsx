import { Section } from "../components/Section";
import { education } from "../data/content";

export function Education() {
  const { degree, field, school, graduated, results } = education;
  return (
    <Section id="education" title="Education">
      <div className="flex flex-wrap justify-between gap-x-16 gap-y-6 border-t border-line pt-6">
        <div>
          <h3 className="text-xl font-semibold">{degree}</h3>
          <p>{field}</p>
          <p className="text-muted">{school}</p>
          <p className="text-muted">{graduated}</p>
        </div>
        <dl className="flex flex-wrap gap-x-10 gap-y-4">
          {results.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-muted">{label}</dt>
              <dd className="text-xl font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
