# VideoPromptLab

VideoPromptLab is an English AI video prompt generator built with Next.js App Router, TypeScript, and Tailwind CSS. It turns a rough video idea into a copy-ready prompt pack with platform-specific prompts, shot scripts, keyframe image prompts, negative prompts, voiceover suggestions, and SEO-friendly educational pages.

## Core Pages

- `/` - Main AI video prompt generator
- `/kling-ai-prompt-generator`
- `/runway-prompt-generator`
- `/ltx-video-prompt-generator`
- `/image-to-video-prompt-generator`
- `/ai-short-film-prompt-generator`
- `/comfyui-video-prompt-generator`
- `/pika-prompt-generator`
- `/veo-prompt-generator`
- `/ai-video-prompt-examples`
- `/blog/how-to-write-ai-video-prompts`
- `/blog/best-ai-video-prompt-templates`
- `/about`
- `/privacy`
- `/terms`

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification

Run these before deployment:

```bash
npm run lint
npm test
npm run build
npm audit --omit=dev
```

## Deployment

The project is ready for Vercel's default Next.js deployment flow.

1. Push the repository to GitHub.
2. Import the repo in Vercel.
3. Keep the default build command: `npm run build`.
4. Set the production URL:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

If this environment variable is not set, the app falls back to `https://videopromptlab.com` for canonical URLs, sitemap entries, and Open Graph metadata.

## SEO Notes

- `src/app/sitemap.ts` generates `/sitemap.xml`.
- `src/app/robots.ts` allows crawler access and links the sitemap.
- `src/app/manifest.ts` generates `/manifest.webmanifest`.
- `src/app/opengraph-image.tsx` generates the default social preview image.
- Content and route data live in `src/lib/content.ts` and `src/lib/site.ts`.

## Future Integrations

- Add an API route for LLM-enhanced prompt generation while keeping the local template engine as a fallback.
- Add analytics by wiring `src/lib/analytics.ts` to GA4, Plausible, PostHog, or another provider.
- Add paid plans with Stripe when batch generation, saved prompt packs, or exports show demand.
- Add sponsor or affiliate links only with clear disclosure and editorial review.
