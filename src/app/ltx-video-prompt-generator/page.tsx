import type { Metadata } from "next";
import { PlatformToolPage } from "@/components/platform-tool-page";
import { getPlatformPageBySlug } from "@/lib/content";
import { createMetadata } from "@/lib/site";

const pageData = getPlatformPageBySlug("ltx-video-prompt-generator");

export const metadata: Metadata = createMetadata({
  title: pageData.title,
  description: pageData.description,
  path: "/ltx-video-prompt-generator",
});

export default function LtxVideoPromptGeneratorPage() {
  return <PlatformToolPage data={pageData} />;
}
