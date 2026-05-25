import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { AdSlot } from "@/components/ad-slot";

export function ArticleLayout({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
            {eyebrow}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">{description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/#generator"
              className="inline-flex items-center gap-2 rounded-md bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Open generator
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
            <Link
              href="/ai-video-prompt-examples"
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-emerald-400 hover:bg-emerald-50"
            >
              View examples
            </Link>
          </div>
        </div>
      </section>
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 text-lg leading-8 text-slate-700">
          {children}
        </div>
        <div className="mt-10">
          <AdSlot label="Article sponsor resource" />
        </div>
      </article>
    </>
  );
}
