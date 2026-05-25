import type { Metadata } from "next";
import { PlatformToolPage } from "@/components/platform-tool-page";
import { getPlatformPageBySlug } from "@/lib/content";
import { createMetadata } from "@/lib/site";

const pageData = getPlatformPageBySlug("kling-ai-prompt-generator");

export const metadata: Metadata = createMetadata({
  title: pageData.title,
  description: pageData.description,
  path: "/kling-ai-prompt-generator",
});

export default function KlingAiPromptGeneratorPage() {
  return <PlatformToolPage data={pageData} />;
}
