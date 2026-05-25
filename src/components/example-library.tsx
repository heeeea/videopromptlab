"use client";

import { useState } from "react";
import { Copy, WandSparkles } from "lucide-react";
import type { PromptExample } from "@/lib/content";
import { trackEvent } from "@/lib/analytics";

export function ExampleLibrary({ examples }: { examples: PromptExample[] }) {
  const [copied, setCopied] = useState<string | null>(null);

  async function copyExample(example: PromptExample) {
    const text = `${example.title}\nPlatform: ${example.platform}\nIdea: ${example.idea}\nPrompt: ${example.prompt}`;
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
    }
    setCopied(example.title);
    trackEvent("copy_prompt", {
      platform: example.platform,
      section: "example_library",
    });
    window.setTimeout(() => setCopied(null), 1400);
  }

  function markExample(example: PromptExample) {
    trackEvent("example_clicked", {
      example: example.title,
      platform: example.platform,
    });
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {examples.map((example) => (
        <article
          key={example.title}
          className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
              {example.platform}
            </p>
            <WandSparkles aria-hidden="true" size={17} className="text-orange-500" />
          </div>
          <button
            type="button"
            onClick={() => markExample(example)}
            className="mt-3 text-left text-xl font-semibold text-slate-950 transition hover:text-emerald-800"
          >
            {example.title}
          </button>
          <p className="mt-3 text-sm leading-6 text-slate-600">{example.idea}</p>
          <p className="mt-4 rounded-lg bg-slate-50 p-3 font-mono text-xs leading-5 text-slate-700">
            {example.prompt}
          </p>
          <button
            type="button"
            onClick={() => copyExample(example)}
            className="mt-4 inline-flex items-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-800 transition hover:border-emerald-400 hover:bg-emerald-50"
            title={`Copy ${example.title}`}
          >
            <Copy aria-hidden="true" size={15} />
            {copied === example.title ? "Copied" : "Copy"}
          </button>
        </article>
      ))}
    </div>
  );
}
