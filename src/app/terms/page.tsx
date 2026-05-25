import type { Metadata } from "next";
import { FAQ } from "@/components/faq";
import { PageSection } from "@/components/page-section";
import { createMetadata } from "@/lib/site";

const faq = [
  {
    question: "Do generated prompts guarantee a specific AI video result?",
    answer:
      "No. AI video tools are probabilistic. VideoPromptLab provides structured prompt text, but each platform controls its own generation behavior.",
  },
  {
    question: "Can I use generated prompts for client work?",
    answer:
      "You can use the text as a starting point, but you are responsible for checking rights, platform terms, and client requirements.",
  },
  {
    question: "Will terms change when paid features launch?",
    answer:
      "Yes. Subscription, refund, account, and support terms should be added before any paid plan goes live.",
  },
];

export const metadata: Metadata = createMetadata({
  title: "Terms of Service | VideoPromptLab",
  description:
    "Basic terms of service for using VideoPromptLab, an AI video prompt generator MVP.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
            Terms
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Last updated: May 24, 2026. These terms are a basic starting point
            for the MVP and should be reviewed before commercial launch.
          </p>
        </div>
      </section>

      <PageSection title="Using VideoPromptLab" eyebrow="Terms">
        <div className="grid gap-6 text-lg leading-8 text-slate-700">
          <section>
            <h3 className="text-2xl font-semibold text-slate-950">
              Prompt text is guidance
            </h3>
          </section>
          <p>
            VideoPromptLab provides prompt-generation text for creative and
            educational use. The generated prompts are suggestions, not
            guarantees that any AI video platform will produce a specific
            result.
          </p>
          <p>
            You are responsible for reviewing generated text, checking the terms
            of any AI video tool you use, and making sure your inputs and
            outputs do not violate laws, contracts, platform rules, or the
            rights of other people.
          </p>
          <p>
            Do not use the site to create illegal, harmful, deceptive, or
            rights-infringing content. Do not attempt to disrupt the service,
            scrape it abusively, or reverse engineer future paid features.
          </p>
        </div>
      </PageSection>

      <PageSection title="Availability and changes" eyebrow="MVP">
        <div className="grid gap-6 text-lg leading-8 text-slate-700">
          <section>
            <h3 className="text-2xl font-semibold text-slate-950">
              Early product status
            </h3>
          </section>
          <p>
            The MVP is provided as-is. Features may change as the site tests SEO
            growth, product demand, subscriptions, ads, affiliate links, and API
            integrations.
          </p>
          <p>
            If paid plans are added later, pricing, refund rules, account terms,
            and support expectations should be defined before launch.
          </p>
        </div>
      </PageSection>

      <PageSection title="Terms FAQ" eyebrow="FAQ">
        <FAQ items={faq} />
      </PageSection>
    </>
  );
}
