import { siteConfig } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border px-6 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 text-xs text-muted sm:flex-row">
        <p>
          © {year} {siteConfig.name}
        </p>
        <p>Built with Next.js, deployed on Vercel.</p>
      </div>
    </footer>
  );
}
