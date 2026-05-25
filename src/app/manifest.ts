import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VideoPromptLab",
    short_name: "VideoPromptLab",
    description:
      "AI video prompt generator for Kling, Runway, LTX Video, Pika, Veo, and ComfyUI.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7faf8",
    theme_color: "#111827",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
