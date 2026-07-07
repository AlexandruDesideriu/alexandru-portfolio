import { siteConfig } from "@/lib/data";

export default function Contact() {
  return (
    <section
      id="contact"
      className="section mx-auto max-w-5xl border-t border-border px-6 py-20"
    >
      <h2 className="mb-8 font-mono text-sm uppercase tracking-widest text-accent">
        Contact
      </h2>

      <div className="max-w-xl">
        <p className="text-base leading-7 text-muted sm:text-lg">
          Have a question or want to work together? Feel free to reach out.
        </p>

        <div className="mt-6 flex flex-wrap gap-4">
          <a
            href={`mailto:${siteConfig.email}`}
            className="rounded-md bg-accent-strong px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent"
          >
            {siteConfig.email}
          </a>

          {siteConfig.social.github && (
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              GitHub
            </a>
          )}

          {siteConfig.social.linkedin && (
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              LinkedIn
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
