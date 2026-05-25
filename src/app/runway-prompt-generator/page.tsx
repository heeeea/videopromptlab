import type { Metadata } from "next";
import { PlatformToolPage } from "@/components/platform-tool-page";
import { getPlatformPageBySlug } from "@/lib/content";
import { createMetadata } from "@/lib/site";

const pageData = getPlatformPageBySlug("runway-prompt-generator");

export const metadata: Metadata = createMetadata({
  title: pageData.title,
  description: pageData.description,
  path: "/runway-prompt-generator",
});

export default function RunwayPromptGeneratorPage() {
  return <PlatformToolPage data={pageData} />;
}
