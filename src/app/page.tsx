import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Film, Layers3, Search } from "lucide-react";
import { AdSlot } from "@/components/ad-slot";
import { AffiliateTools } from "@/components/affiliate-tools";
import { FAQ } from "@/components/faq";
import { PageSection } from "@/components/page-section";
import { PlatformComparison } from "@/components/platform-comparison";
import { ProPlan } from "@/components/pro-plan";
import { PromptGenerator } from "@/components/prompt-generator";
import { homeFaq, homepageExamples } from "@/lib/content";
import { createMetadata } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title:
    "AI Video Prompt Generator for Kling, Runway, LTX, Pika and Veo | VideoPromptLab",
  description:
    "Turn a video idea into AI video prompts, shot scripts, negative prompts, keyframe prompts, and copy-ready output for Kling AI, Runway, LTX Video, Pika, Veo, ComfyUI, and more.",
  path: "/",
});

const featureCards = [
  {
    icon: Film,
    title: "Platform-specific prompt formats",
    text: "Kling gets motion and lighting detail, Runway gets continuity language, LTX gets short clear action beats, and ComfyUI gets workflow-friendly prompt blocks.",
  },
  {
    icon: Layers3,
    title: "A full prompt pack, not one sentence",
    text: "Generate a final video prompt, shot-by-shot script, image keyframe prompts, negative prompt, and voiceover or dialogue suggestion.",
  },
  {
    icon: Search,
    title: "SEO-ready content structure",
    text: "The site includes crawlable guides, examples, FAQs, internal links, sitemap, robots, and metadata for testing organic acquisition.",
  },
];

export default function Home() {
  return (
    <>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.86fr_1.14fr] lg:px-8">
          <div className="flex flex-col lg:pt-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
              Free AI video prompt tool
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              AI Video Prompt Generator for Kling, Runway, LTX, Pika and Veo
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Turn a rough video idea into a structured English prompt pack:
              platform-specific direction, shot script, keyframe prompts,
              negative prompt, and copy-ready output.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#generator"
                className="inline-flex items-center gap-2 rounded-md bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Generate a prompt
                <ArrowRight aria-hidden="true" size={17} />
              </a>
              <Link
                href="/ai-video-prompt-examples"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-emerald-400 hover:bg-emerald-50"
              >
                Browse examples
              </Link>
            </div>
            <div className="mt-8 grid gap-3 text-sm text-slate-700 sm:grid-cols-3">
              {["No API required", "Copy-ready output", "SEO MVP structure"].map(
                (item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2
                      aria-hidden="true"
                      size={17}
                      className="text-emerald-600"
                    />
                    {item}
                  </div>
                ),
              )}
            </div>
          </div>
          <PromptGenerator
            examples={homepageExamples.map((example) => ({
              label: example.title,
              idea: example.idea,
              platform: example.platform,
            }))}
          />
        </div>
      </section>

      <PageSection
        eyebrow="Definition"
        title="What is an AI video prompt generator?"
      >
        <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <div className="prose prose-slate max-w-none">
            <p className="text-lg leading-8 text-slate-700">
              An AI video prompt generator turns a plain-language idea into
              production-style instructions for a video model. A useful prompt
              does more than name a subject. It explains what should happen,
              how the camera should move, what the light is doing, what the
              final frame should resolve to, and what visual problems the model
              should avoid.
            </p>
            <p className="mt-4 text-lg leading-8 text-slate-700">
              VideoPromptLab is built for creators who switch between tools.
              Kling, Runway, LTX Video, Pika, Veo, and ComfyUI all respond to
              slightly different prompt structures, so the generator adapts the
              wording instead of giving you one generic paragraph.
            </p>
          </div>
          <AdSlot label="Homepage sponsor resource" />
        </div>
      </PageSection>

      <PageSection eyebrow="Features" title="Why this generator is useful">
        <div className="grid gap-4 md:grid-cols-3">
          {featureCards.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-slate-950 text-emerald-300">
                  <Icon aria-hidden="true" size={20} />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-slate-950">
                  {feature.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">{feature.text}</p>
              </article>
            );
          })}
        </div>
      </PageSection>

      <PageSection eyebrow="Workflow" title="How it works">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: "1. Describe the idea",
              text: "Start with the subject, scene, and action. A simple idea is enough because the generator adds structure.",
            },
            {
              title: "2. Choose a platform",
              text: "Pick Kling, Runway, LTX Video, Pika, Veo, ComfyUI, or a general format. Each template changes the output.",
            },
            {
              title: "3. Copy the prompt pack",
              text: "Use the final prompt, shot plan, keyframes, negative prompt, and dialogue suggestion inside your preferred tool.",
            },
          ].map((step) => (
            <article
              key={step.title}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-xl font-semibold text-slate-950">
                {step.title}
              </h2>
              <p className="mt-3 leading-7 text-slate-600">{step.text}</p>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection eyebrow="Platforms" title="Supported platforms">
        <PlatformComparison />
      </PageSection>

      <PageSection eyebrow="Examples" title="Prompt examples">
        <div className="grid gap-4 md:grid-cols-3">
          {homepageExamples.map((example) => (
            <article
              key={example.title}
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-orange-600">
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

      <PageSection eyebrow="MVP monetization" title="Built for later revenue tests">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.7fr]">
          <ProPlan />
          <AdSlot label="Creator workflow sponsor resource" />
        </div>
        <div className="mt-6">
          <AffiliateTools />
        </div>
      </PageSection>

      <PageSection eyebrow="FAQ" title="AI video prompt generator FAQ">
        <FAQ items={homeFaq} />
      </PageSection>
    </>
  );
}
