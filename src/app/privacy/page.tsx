import type { Metadata } from "next";
import { FAQ } from "@/components/faq";
import { PageSection } from "@/components/page-section";
import { createMetadata } from "@/lib/site";

const faq = [
  {
    question: "Does VideoPromptLab store my prompt ideas?",
    answer:
      "The current MVP generates prompts locally from templates and does not include user accounts or a prompt database.",
  },
  {
    question: "Will analytics be added later?",
    answer:
      "The code includes event names for future analytics, but any real analytics provider should be disclosed in this policy before launch.",
  },
  {
    question: "Should I paste private scripts into the tool?",
    answer:
      "Avoid pasting confidential scripts, customer data, unreleased campaign details, or material you do not have rights to use.",
  },
];

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy | VideoPromptLab",
  description:
    "Basic privacy policy for VideoPromptLab, including local prompt generation, future analytics, cookies, and contact expectations.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
            Privacy
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Last updated: May 24, 2026. This is a basic policy for the MVP
            version of VideoPromptLab.
          </p>
        </div>
      </section>

      <PageSection title="What we collect" eyebrow="Policy">
        <div className="grid gap-6 text-lg leading-8 text-slate-700">
          <section>
            <h3 className="text-2xl font-semibold text-slate-950">
              Local prompt generation
            </h3>
          </section>
          <p>
            The current MVP generates prompts locally from templates. It does
            not require an account, payment, or a paid AI API. Text you type
            into the generator is processed in the browser by the site code.
          </p>
          <p>
            The project includes a small analytics event wrapper for future
            measurement. If analytics are connected later, the site may collect
            basic usage events such as prompt generation, copy actions, selected
            platforms, and example clicks. These events should be used to
            understand product performance, not to sell personal information.
          </p>
          <p>
            If advertising, affiliate links, accounts, payments, or email
            features are added later, this policy should be updated before those
            features go live.
          </p>
        </div>
      </PageSection>

      <PageSection title="Cookies and third parties" eyebrow="Data">
        <div className="grid gap-6 text-lg leading-8 text-slate-700">
          <section>
            <h3 className="text-2xl font-semibold text-slate-950">
              Future service providers
            </h3>
          </section>
          <p>
            The MVP does not need cookies for the core prompt generator. Future
            analytics, ads, affiliate tracking, or payment providers may use
            cookies or similar technologies. Any such services should be listed
            here when connected.
          </p>
          <p>
            Do not paste confidential business plans, private customer data,
            unreleased scripts, personal identifiers, or material you are not
            allowed to use into any online tool.
          </p>
        </div>
      </PageSection>

      <PageSection title="Privacy FAQ" eyebrow="FAQ">
        <FAQ items={faq} />
      </PageSection>
    </>
  );
}
