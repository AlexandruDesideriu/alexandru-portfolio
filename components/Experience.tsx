import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section
      id="experience"
      className="section mx-auto max-w-5xl border-t border-border px-6 py-20"
    >
      <h2 className="mb-8 font-mono text-sm uppercase tracking-widest text-accent">
        Experience
      </h2>

      <ol className="space-y-10">
        {experience.map((item, i) => (
          <li
            key={i}
            className="grid gap-1 sm:grid-cols-[1fr_2fr] sm:gap-8"
          >
            <div>
              <p className="text-sm text-muted">{item.period}</p>
            </div>
            <div>
              <h3 className="text-base font-medium text-foreground">
                {item.role} · {item.company}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
                {item.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
