import type { Metadata } from "next";
import { LongTailToolPage } from "@/components/long-tail-tool-page";
import { getLongTailPageBySlug } from "@/lib/content";
import { createMetadata } from "@/lib/site";

const pageData = getLongTailPageBySlug("veo-prompt-generator");

export const metadata: Metadata = createMetadata({
  title: pageData.title,
  description: pageData.description,
  path: "/veo-prompt-generator",
});

export default function VeoPromptGeneratorPage() {
  return <LongTailToolPage data={pageData} />;
}
