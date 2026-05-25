import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { AdSlot } from "@/components/ad-slot";
import { AffiliateTools } from "@/components/affiliate-tools";
import { FAQ } from "@/components/faq";
import { PageSection } from "@/components/page-section";
import { ProPlan } from "@/components/pro-plan";
import { PromptGenerator } from "@/components/prompt-generator";
import type { PlatformPageData } from "@/lib/content";

export function PlatformToolPage({ data }: { data: PlatformPageData }) {
  return (
    <>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-orange-600">
              {data.eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              {data.h1}
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">{data.intro}</p>
            <div className="mt-6 grid gap-3">
              {data.strengths.map((strength) => (
                <div key={strength} className="flex items-start gap-3">
                  <CheckCircle2
                    aria-hidden="true"
                    size={20}
                    className="mt-1 shrink-0 text-emerald-600"
                  />
                  <p className="leading-7 text-slate-700">{strength}</p>
                </div>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#generator"
                className="inline-flex items-center gap-2 rounded-md bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Open generator
                <ArrowRight aria-hidden="true" size={17} />
              </a>
              <Link
                href="/ai-video-prompt-examples"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-emerald-400 hover:bg-emerald-50"
              >
                See examples
              </Link>
            </div>
          </div>
          <PromptGenerator
            initialPlatform={data.platform}
            initialIdea={data.examples[0]?.idea}
            examples={data.examples.map((example) => ({
              label: example.title,
              idea: example.idea,
              platform: example.platform,
            }))}
          />
        </div>
      </section>

      <PageSection title={`${data.platform} prompt examples`} eyebrow="Examples">
        <div className="grid gap-4 md:grid-cols-3">
          {data.examples.map((example) => (
            <article
              key={example.title}
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                {example.platform}
              </p>
              <h2 className="mt-2 text-xl font-semibold text-slate-950">
                {example.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {example.idea}
              </p>
              <p className="mt-4 rounded-lg bg-slate-50 p-3 font-mono text-xs leading-5 text-slate-700">
                {example.prompt}
              </p>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection title="What this tool helps you solve" eyebrow="Use case">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-950">
              The prompt problem
            </h2>
            <p className="mt-3 text-lg leading-8 text-slate-700">
              {data.problem}
            </p>
          </article>
          <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-950">
              Who it is for
            </h2>
            <div className="mt-4 grid gap-3">
              {data.audience.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    aria-hidden="true"
                    size={19}
                    className="mt-1 shrink-0 text-emerald-600"
                  />
                  <p className="leading-7 text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </PageSection>

      <PageSection title={`Tips for better ${data.platform} prompts`} eyebrow="Practical tips">
        <div className="grid gap-4 md:grid-cols-3">
          {data.tips.map((tip) => (
            <div
              key={tip}
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-slate-950">{tip}</h3>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection title={`Common ${data.platform} prompt mistakes`} eyebrow="Avoid these">
        <div className="grid gap-4 md:grid-cols-3">
          {data.commonMistakes.map((mistake) => (
            <article
              key={mistake}
              className="rounded-lg border border-orange-200 bg-orange-50 p-5"
            >
              <h3 className="text-lg font-semibold text-slate-950">
                {mistake}
              </h3>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection title="Monetization slots" eyebrow="Growth-ready">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.7fr]">
          <ProPlan />
          <AdSlot label={`${data.platform} sponsor slot`} />
        </div>
        <div className="mt-6">
          <AffiliateTools />
        </div>
      </PageSection>

      <PageSection title={`${data.platform} FAQ`} eyebrow="FAQ">
        <FAQ items={data.faq} />
      </PageSection>

      <PageSection title={`Related ${data.platform} resources`} eyebrow="Next steps">
        <div className="grid gap-4 md:grid-cols-3">
          {data.relatedLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-300 hover:bg-emerald-50"
            >
              <h2 className="text-xl font-semibold text-slate-950">
                {link.label}
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {link.description}
              </p>
            </Link>
          ))}
        </div>
      </PageSection>
    </>
  );
}
