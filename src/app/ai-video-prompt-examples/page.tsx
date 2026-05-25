import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AdSlot } from "@/components/ad-slot";
import { ExampleLibrary } from "@/components/example-library";
import { FAQ } from "@/components/faq";
import { PageSection } from "@/components/page-section";
import { promptExamples } from "@/lib/content";
import { createMetadata } from "@/lib/site";

const faq = [
  {
    question: "How should I adapt these AI video prompt examples?",
    answer:
      "Keep the structure but replace the subject, setting, action, and mood with your own idea. The best examples are patterns, not scripts you must copy word for word.",
  },
  {
    question: "Can the same prompt work in every AI video tool?",
    answer:
      "Sometimes, but platform-specific wording usually helps. Kling often benefits from physical motion detail, Runway from continuity, LTX from short direct action, and ComfyUI from separated positive and negative prompt blocks.",
  },
  {
    question: "Should I start from examples or from the generator?",
    answer:
      "Use examples when you want inspiration. Use the generator when you already have a rough idea and want a structured output pack quickly.",
  },
];

export const metadata: Metadata = createMetadata({
  title: "AI Video Prompt Examples for Kling, Runway, LTX, Pika and Veo",
  description:
    "Browse practical AI video prompt examples for Kling AI, Runway, LTX Video, Pika, Veo, ComfyUI, and general image-to-video workflows.",
  path: "/ai-video-prompt-examples",
});

export default function AiVideoPromptExamplesPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-orange-600">
            Prompt examples
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            AI Video Prompt Examples for Kling, Runway, LTX, Pika, Veo and
            ComfyUI
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Use these examples as reusable prompt patterns. Each one includes a
            simple idea and a platform-aware prompt style, so you can see how
            wording changes across AI video tools.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/#generator"
              className="inline-flex items-center gap-2 rounded-md bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Generate your own
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
            <Link
              href="/blog/best-ai-video-prompt-templates"
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-emerald-400 hover:bg-emerald-50"
            >
              Read templates guide
            </Link>
          </div>
        </div>
      </section>

      <PageSection title="Copy-ready AI video prompt examples" eyebrow="Library">
        <ExampleLibrary examples={promptExamples} />
      </PageSection>

      <PageSection title="How to use these examples" eyebrow="Method">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Swap the subject",
              text: "Keep the camera and lighting language, but replace the person, product, object, or place with your own concept.",
            },
            {
              title: "Keep one action",
              text: "The most reliable examples focus on one readable change instead of asking the model to solve an entire commercial.",
            },
            {
              title: "Add negatives last",
              text: "Use negatives to reduce common model artifacts after the core scene direction is already clear.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-xl font-semibold text-slate-950">
                {item.title}
              </h2>
              <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection title="Examples page sponsorship slot" eyebrow="Growth">
        <AdSlot label="Examples page sponsor resource" />
      </PageSection>

      <PageSection title="AI video prompt examples FAQ" eyebrow="FAQ">
        <FAQ items={faq} />
      </PageSection>
    </>
  );
}
