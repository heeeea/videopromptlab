import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { FAQ } from "@/components/faq";
import { PageSection } from "@/components/page-section";
import { createMetadata } from "@/lib/site";

const faq = [
  {
    question: "Who is VideoPromptLab for?",
    answer:
      "It is for creators, marketers, founders, editors, and SEO operators who need repeatable AI video prompt workflows without starting from a blank page.",
  },
  {
    question: "Why start with local templates instead of an AI API?",
    answer:
      "Local templates keep the MVP fast, inexpensive, and easy to validate. An AI API can be added once search demand and user behavior justify the extra cost.",
  },
  {
    question: "Will the site add paid features?",
    answer:
      "The codebase leaves room for a future Pro plan with batch generation, exports, saved prompt packs, and advanced platform presets.",
  },
];

export const metadata: Metadata = createMetadata({
  title: "About VideoPromptLab",
  description:
    "Learn about VideoPromptLab, a practical AI video prompt generator built to test SEO-led growth for AI creator tools.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
            About
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            VideoPromptLab helps creators write better AI video prompts.
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            The site is an MVP for a simple thesis: useful AI tools, practical
            SEO content, and careful monetization can become a sustainable
            English-language tool site.
          </p>
        </div>
      </section>

      <PageSection title="What the site does" eyebrow="Product">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Structured outputs",
              text: "Turns rough ideas into structured AI video prompt packs.",
            },
            {
              title: "Platform awareness",
              text: "Adapts prompt language for Kling AI, Runway, LTX Video, Pika, Veo, ComfyUI, and general workflows.",
            },
            {
              title: "Growth content",
              text: "Publishes useful guides, examples, FAQs, and internal links for organic search testing.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
            >
              <CheckCircle2 aria-hidden="true" className="text-emerald-600" />
              <h3 className="mt-3 text-xl font-semibold text-slate-950">
                {item.title}
              </h3>
              <p className="mt-2 leading-7 text-slate-700">{item.text}</p>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection title="Monetization philosophy" eyebrow="Business model">
        <div className="max-w-3xl text-lg leading-8 text-slate-700">
          <p>
            VideoPromptLab currently uses local templates and does not require a
            paid model API. Future revenue tests may include a Pro plan,
            carefully disclosed affiliate links, and low-noise ad placements.
            The goal is to keep the free tool useful while adding paid features
            only where they genuinely save time.
          </p>
          <p className="mt-5">
            Start with the{" "}
            <Link
              href="/#generator"
              className="font-semibold text-emerald-700 hover:text-emerald-900"
            >
              AI video prompt generator
            </Link>{" "}
            or browse{" "}
            <Link
              href="/ai-video-prompt-examples"
              className="font-semibold text-emerald-700 hover:text-emerald-900"
            >
              prompt examples
            </Link>
            .
          </p>
        </div>
      </PageSection>

      <PageSection title="About VideoPromptLab FAQ" eyebrow="FAQ">
        <FAQ items={faq} />
      </PageSection>
    </>
  );
}
