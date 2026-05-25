import { describe, expect, it } from "vitest";
import {
  getLongTailPageBySlug,
  longTailPages,
  platformPages,
} from "./content";
import { navLinks, sitemapRoutes } from "./site";

const requiredLongTailPaths = [
  "/image-to-video-prompt-generator",
  "/ai-short-film-prompt-generator",
  "/comfyui-video-prompt-generator",
  "/pika-prompt-generator",
  "/veo-prompt-generator",
];

describe("SEO content model", () => {
  it("defines complete SEO sections for each core platform page", () => {
    expect(platformPages).toHaveLength(3);

    for (const page of platformPages) {
      expect(page.problem.length).toBeGreaterThan(120);
      expect(page.audience.length).toBeGreaterThanOrEqual(3);
      expect(page.commonMistakes.length).toBeGreaterThanOrEqual(3);
      expect(page.relatedLinks.length).toBeGreaterThanOrEqual(3);
      expect(page.examples).toHaveLength(3);
      expect(page.faq.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("defines five long-tail pages with unique metadata and generator content", () => {
    expect(longTailPages.map((page) => `/${page.slug}`)).toEqual(
      requiredLongTailPaths,
    );

    const titles = new Set(longTailPages.map((page) => page.title));
    const descriptions = new Set(longTailPages.map((page) => page.description));

    expect(titles.size).toBe(longTailPages.length);
    expect(descriptions.size).toBe(longTailPages.length);

    for (const page of longTailPages) {
      expect(page.intro.length).toBeGreaterThan(180);
      expect(page.examples).toHaveLength(3);
      expect(page.faq.length).toBeGreaterThanOrEqual(3);
      expect(page.relatedLinks.length).toBeGreaterThanOrEqual(3);
      expect(getLongTailPageBySlug(page.slug)).toBe(page);
    }
  });

  it("includes long-tail pages in sitemap and navigation", () => {
    const sitemapPaths = sitemapRoutes.map((route) => route.path);
    const navPaths = navLinks.map((link) => link.href);

    for (const path of requiredLongTailPaths) {
      expect(sitemapPaths).toContain(path);
    }

    expect(navPaths).toContain("/image-to-video-prompt-generator");
    expect(navPaths).toContain("/comfyui-video-prompt-generator");
    expect(navPaths).toContain("/pika-prompt-generator");
    expect(navPaths).toContain("/veo-prompt-generator");
  });
});
