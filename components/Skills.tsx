import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section
      id="skills"
      className="section mx-auto max-w-5xl border-t border-border px-6 py-20"
    >
      <h2 className="mb-8 font-mono text-sm uppercase tracking-widest text-accent">
        Skills
      </h2>

      <div className="grid gap-8 sm:grid-cols-3">
        {skills.map((group) => (
          <div key={group.category}>
            <h3 className="mb-3 text-sm font-medium text-foreground">
              {group.category}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
