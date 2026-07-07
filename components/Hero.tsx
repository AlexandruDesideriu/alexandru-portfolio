import { siteConfig } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="top"
      className="section mx-auto flex max-w-5xl flex-col items-start gap-6 px-6 py-28 sm:py-36"
    >
      <p className="font-mono text-sm text-accent">Hi, I&apos;m</p>
      <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
        {siteConfig.name}
      </h1>
      <h2 className="text-2xl font-medium text-muted sm:text-3xl">
        {siteConfig.title}
      </h2>
      <p className="max-w-xl text-base leading-7 text-muted sm:text-lg">
        {siteConfig.tagline}
      </p>

      <div className="mt-4 flex flex-wrap gap-4">
        <a
          href="#contact"
          className="rounded-md bg-accent-strong px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent"
        >
          Get in touch
        </a>
        <a
          href={siteConfig.resumeUrl}
          className="rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
        >
          View résumé
        </a>
      </div>
    </section>
  );
}
