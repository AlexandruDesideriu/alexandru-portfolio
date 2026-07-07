import { about, siteConfig } from "@/lib/data";

export default function About() {
  return (
    <section
      id="about"
      className="section mx-auto max-w-5xl border-t border-border px-6 py-20"
    >
      <h2 className="mb-8 font-mono text-sm uppercase tracking-widest text-accent">
        {about.heading}
      </h2>

      <div className="max-w-2xl space-y-4 text-base leading-7 text-muted sm:text-lg">
        {about.paragraphs.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
        <p className="text-sm text-muted/80">Based in {siteConfig.location}</p>
      </div>
    </section>
  );
}
