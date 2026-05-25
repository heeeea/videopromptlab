import Link from "next/link";
import { navLinks, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div>
          <p className="text-lg font-semibold text-slate-950">{siteConfig.name}</p>
          <p className="mt-3 max-w-md leading-7 text-slate-600">
            A practical AI video prompt generator for creators, marketers, and
            operators testing video workflows across modern generation tools.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Tools
          </h2>
          <div className="mt-3 grid gap-2">
            {navLinks.slice(0, 5).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-slate-600 hover:text-slate-950"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Site
          </h2>
          <div className="mt-3 grid gap-2">
            <Link href="/about" className="text-sm text-slate-600 hover:text-slate-950">
              About
            </Link>
            <Link href="/privacy" className="text-sm text-slate-600 hover:text-slate-950">
              Privacy
            </Link>
            <Link href="/terms" className="text-sm text-slate-600 hover:text-slate-950">
              Terms
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200 px-4 py-5 text-center text-sm text-slate-500">
        © 2026 {siteConfig.name}. Built for SEO experiments, useful prompts, and
        responsible monetization tests.
      </div>
    </footer>
  );
}
