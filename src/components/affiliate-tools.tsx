import Link from "next/link";
import { ExternalLink } from "lucide-react";

const recommendedTools = [
  {
    name: "AI video generation tools",
    description: "Compare platforms by motion quality, image-to-video support, pricing, and commercial terms.",
  },
  {
    name: "Stock music and sound effects",
    description: "Useful for turning generated clips into finished social videos.",
  },
  {
    name: "Creator workflow software",
    description: "Useful for storyboarding, editing, campaign planning, and publishing generated clips.",
  },
];

export function AffiliateTools() {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      {/* Future affiliate placement: replace these editorial resource cards with disclosed affiliate links only after approval. */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-orange-600">
            Recommended AI video tools
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">
            Editorial picks to compare before you spend credits
          </h2>
        </div>
        <Link
          href="/about"
          className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-900"
        >
          Disclosure plan
          <ExternalLink aria-hidden="true" size={16} />
        </Link>
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {recommendedTools.map((tool) => (
          <div
            key={tool.name}
            className="rounded-lg border border-slate-200 bg-slate-50 p-4"
          >
            <h3 className="font-semibold text-slate-950">{tool.name}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {tool.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
