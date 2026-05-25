import type { Metadata } from "next";

export const siteConfig = {
  name: "VideoPromptLab",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://videopromptlab.com",
  description:
    "Generate structured AI video prompts, shot scripts, negative prompts, and keyframe prompts for Kling AI, Runway, LTX Video, Pika, Veo, ComfyUI, and general AI video workflows.",
};

export const navLinks = [
  { href: "/", label: "Generator" },
  { href: "/kling-ai-prompt-generator", label: "Kling" },
  { href: "/runway-prompt-generator", label: "Runway" },
  { href: "/ltx-video-prompt-generator", label: "LTX Video" },
  { href: "/image-to-video-prompt-generator", label: "Image to Video" },
  { href: "/comfyui-video-prompt-generator", label: "ComfyUI" },
  { href: "/pika-prompt-generator", label: "Pika" },
  { href: "/veo-prompt-generator", label: "Veo" },
  { href: "/ai-video-prompt-examples", label: "Examples" },
  { href: "/blog/how-to-write-ai-video-prompts", label: "Guide" },
];

export const sitemapRoutes = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  {
    path: "/kling-ai-prompt-generator",
    priority: 0.9,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/runway-prompt-generator",
    priority: 0.9,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/ltx-video-prompt-generator",
    priority: 0.9,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/ai-video-prompt-examples",
    priority: 0.8,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/image-to-video-prompt-generator",
    priority: 0.85,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/ai-short-film-prompt-generator",
    priority: 0.8,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/comfyui-video-prompt-generator",
    priority: 0.85,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/pika-prompt-generator",
    priority: 0.85,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/veo-prompt-generator",
    priority: 0.85,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/blog/how-to-write-ai-video-prompts",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/blog/best-ai-video-prompt-templates",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
  { path: "/about", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
];

export function absoluteUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalizedPath}`;
}

export function createMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = absoluteUrl(path);

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
      locale: "en_US",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} AI video prompt generator preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}
