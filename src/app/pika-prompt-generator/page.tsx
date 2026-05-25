import type { Metadata } from "next";
import { LongTailToolPage } from "@/components/long-tail-tool-page";
import { getLongTailPageBySlug } from "@/lib/content";
import { createMetadata } from "@/lib/site";

const pageData = getLongTailPageBySlug("pika-prompt-generator");

export const metadata: Metadata = createMetadata({
  title: pageData.title,
  description: pageData.description,
  path: "/pika-prompt-generator",
});

export default function PikaPromptGeneratorPage() {
  return <LongTailToolPage data={pageData} />;
}
