import type { Metadata } from "next";
import { LongTailToolPage } from "@/components/long-tail-tool-page";
import { getLongTailPageBySlug } from "@/lib/content";
import { createMetadata } from "@/lib/site";

const pageData = getLongTailPageBySlug("comfyui-video-prompt-generator");

export const metadata: Metadata = createMetadata({
  title: pageData.title,
  description: pageData.description,
  path: "/comfyui-video-prompt-generator",
});

export default function ComfyUiVideoPromptGeneratorPage() {
  return <LongTailToolPage data={pageData} />;
}
