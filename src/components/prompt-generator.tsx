"use client";

import { useState } from "react";
import {
  Clipboard,
  Copy,
  Eraser,
  RefreshCcw,
  WandSparkles,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import {
  generateVideoPrompt,
  type PromptGeneratorInput,
  type PromptGeneratorOutput,
  type VideoPlatform,
  videoPlatforms,
} from "@/lib/prompt-engine";

type ExampleButton = {
  label: string;
  idea: string;
  platform?: VideoPlatform;
};

const styleOptions = [
  "cinematic realism",
  "premium product commercial",
  "documentary handheld",
  "anime-inspired fantasy",
  "surreal dream sequence",
  "minimal studio look",
];

const durationOptions = ["6 seconds", "8 seconds", "10 seconds", "12 seconds", "15 seconds", "20 seconds"];
const ratioOptions = ["16:9", "9:16", "1:1", "4:5", "21:9"];
const languageOptions = ["English", "No dialogue", "Spanish", "French", "German", "Japanese", "Korean"];
const cameraOptions = [
  "slow tracking shot",
  "handheld push-in",
  "macro dolly",
  "locked tripod shot",
  "aerial reveal",
  "smooth orbit",
];
const moodOptions = [
  "tense but hopeful",
  "calm and premium",
  "playful and bright",
  "mysterious and cinematic",
  "warm and documentary",
  "high-energy launch",
];
const outputOptions = [
  "complete prompt pack",
  "image-to-video prompt",
  "cinematic shot plan",
  "storyboard prompt",
];
const regenerateVariations = [
  "with stronger opening composition",
  "with more precise physical motion",
  "with a cleaner final hero frame",
  "with subtler lighting changes",
];

function buildInitialInput(
  initialPlatform: VideoPlatform,
  initialIdea?: string,
): PromptGeneratorInput {
  return {
    idea:
      initialIdea ??
      "A filmmaker places a tiny glowing city model on a desk and watches traffic lights turn on one by one",
    style: "cinematic realism",
    duration: "12 seconds",
    aspectRatio: "16:9",
    platform: initialPlatform,
    dialogueLanguage: "English",
    cameraStyle: "slow tracking shot",
    mood: "tense but hopeful",
    outputType: "complete prompt pack",
  };
}

export function PromptGenerator({
  initialPlatform = "General AI Video",
  initialIdea,
  examples = [],
}: {
  initialPlatform?: VideoPlatform;
  initialIdea?: string;
  examples?: ExampleButton[];
}) {
  const initialInput = buildInitialInput(initialPlatform, initialIdea);
  const [form, setForm] = useState<PromptGeneratorInput>(initialInput);
  const [result, setResult] = useState<PromptGeneratorOutput>(() =>
    generateVideoPrompt(initialInput),
  );
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [copyMessage, setCopyMessage] = useState<string | null>(null);
  const [formWarning, setFormWarning] = useState<string | null>(null);
  const [selectedExample, setSelectedExample] = useState<string | null>(null);
  const [variationIndex, setVariationIndex] = useState(0);

  function updateField<K extends keyof PromptGeneratorInput>(
    field: K,
    value: PromptGeneratorInput[K],
  ) {
    setForm((current) => ({ ...current, [field]: value }));
    setFormWarning(null);

    if (field === "idea") {
      setSelectedExample(null);
    }

    if (field === "platform") {
      trackEvent("platform_selected", { platform: String(value) });
    }
  }

  function handleGenerate() {
    if (!form.idea.trim()) {
      setFormWarning(
        "Add a video idea or choose an example chip before generating a prompt pack.",
      );
      return;
    }

    const generated = generateVideoPrompt(form);
    setResult(generated);
    setFormWarning(null);
    trackEvent("generate_prompt", {
      platform: form.platform,
      outputType: form.outputType,
      duration: form.duration,
    });
  }

  function handleRegenerate() {
    if (!form.idea.trim()) {
      setFormWarning(
        "Add a video idea or choose an example chip before regenerating.",
      );
      return;
    }

    const nextIndex = (variationIndex + 1) % regenerateVariations.length;
    setVariationIndex(nextIndex);
    const generated = generateVideoPrompt({
      ...form,
      mood: `${form.mood}, ${regenerateVariations[nextIndex]}`,
    });
    setResult(generated);
    trackEvent("generate_prompt", {
      platform: form.platform,
      outputType: "regenerate",
      variation: nextIndex,
    });
  }

  function handleClear() {
    const resetInput = buildInitialInput(initialPlatform, "");
    setForm(resetInput);
    setResult(generateVideoPrompt(resetInput));
    setCopiedSection(null);
    setCopyMessage(null);
    setFormWarning(null);
    setSelectedExample(null);
  }

  async function copyToClipboard(text: string, section: string) {
    let didCopy = false;

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    setCopiedSection(section);
    const sectionLabel = section.replaceAll("_", " ");
    setCopyMessage(
      didCopy
        ? section === "all"
          ? "Full prompt pack copied."
          : `${sectionLabel} copied.`
        : "Copy is blocked in this browser session. The text is still ready to select.",
    );
    trackEvent("copy_prompt", { platform: form.platform, section });
    window.setTimeout(() => {
      setCopiedSection(null);
      setCopyMessage(null);
    }, 1800);
  }

  function handleExampleClick(example: ExampleButton) {
    const nextInput = {
      ...form,
      idea: example.idea,
      platform: example.platform || form.platform,
    };
    setForm(nextInput);
    setResult(generateVideoPrompt(nextInput));
    setFormWarning(null);
    setSelectedExample(example.label);
    trackEvent("example_clicked", {
      example: example.label,
      platform: nextInput.platform,
    });
  }

  return (
    <section
      id="generator"
      className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
      aria-label="AI video prompt generator"
    >
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            handleGenerate();
          }}
        >
          <div>
            <label htmlFor="idea" className="text-sm font-semibold text-slate-950">
              Video idea
            </label>
            <textarea
              id="idea"
              value={form.idea}
              onChange={(event) => updateField("idea", event.target.value)}
              className="mt-2 min-h-32 w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm leading-6 text-slate-950 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            />
            {formWarning ? (
              <p
                className="mt-2 rounded-md border border-orange-200 bg-orange-50 px-3 py-2 text-sm font-medium text-orange-800"
                role="alert"
              >
                {formWarning}
              </p>
            ) : null}
          </div>

          {examples.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {examples.map((example) => (
                <button
                  key={example.label}
                  type="button"
                  onClick={() => handleExampleClick(example)}
                  className={`rounded-md border px-3 py-2 text-xs font-semibold transition ${
                    selectedExample === example.label
                      ? "border-emerald-500 bg-emerald-100 text-emerald-900 shadow-sm"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
                  }`}
                >
                  {example.label}
                </button>
              ))}
            </div>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              label="Platform"
              value={form.platform}
              options={videoPlatforms}
              onChange={(value) => updateField("platform", value as VideoPlatform)}
            />
            <SelectField
              label="Style"
              value={form.style}
              options={styleOptions}
              onChange={(value) => updateField("style", value)}
            />
            <SelectField
              label="Duration"
              value={form.duration}
              options={durationOptions}
              onChange={(value) => updateField("duration", value)}
            />
            <SelectField
              label="Aspect ratio"
              value={form.aspectRatio}
              options={ratioOptions}
              onChange={(value) => updateField("aspectRatio", value)}
            />
            <SelectField
              label="Language of dialogue"
              value={form.dialogueLanguage}
              options={languageOptions}
              onChange={(value) => updateField("dialogueLanguage", value)}
            />
            <SelectField
              label="Camera style"
              value={form.cameraStyle}
              options={cameraOptions}
              onChange={(value) => updateField("cameraStyle", value)}
            />
            <SelectField
              label="Mood"
              value={form.mood}
              options={moodOptions}
              onChange={(value) => updateField("mood", value)}
            />
            <SelectField
              label="Output type"
              value={form.outputType}
              options={outputOptions}
              onChange={(value) => updateField("outputType", value)}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              title="Generate prompt pack"
            >
              <WandSparkles aria-hidden="true" size={18} />
              Generate
            </button>
            <button
              type="button"
              onClick={handleRegenerate}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-emerald-400 hover:bg-emerald-50"
              title="Regenerate with a variation"
            >
              <RefreshCcw aria-hidden="true" size={18} />
              Regenerate
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-orange-300 hover:bg-orange-50"
              title="Clear inputs"
            >
              <Eraser aria-hidden="true" size={18} />
              Clear
            </button>
          </div>
        </form>

        <div className="min-w-0 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
                  Generated output
                </p>
                <h2 className="mt-1 text-xl font-semibold text-slate-950">
                  Copy-ready prompt pack
                </h2>
              </div>
              <button
                type="button"
                onClick={() => copyToClipboard(result.copyText, "all")}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-emerald-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
                title="Copy full output"
              >
                <Clipboard aria-hidden="true" size={16} />
                {copiedSection === "all" ? "Copied" : "Copy all"}
              </button>
            </div>

            <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
              <div className="rounded-md bg-slate-50 p-3">
                <p className="font-semibold text-slate-950">{form.platform}</p>
                <p className="mt-1 text-slate-600">Platform format</p>
              </div>
              <div className="rounded-md bg-slate-50 p-3">
                <p className="font-semibold text-slate-950">{form.duration}</p>
                <p className="mt-1 text-slate-600">Target length</p>
              </div>
              <div className="rounded-md bg-slate-50 p-3">
                <p className="font-semibold text-slate-950">{form.aspectRatio}</p>
                <p className="mt-1 text-slate-600">Composition</p>
              </div>
            </div>
          </div>

          {copyMessage ? (
            <p
              className="mt-3 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-800"
              aria-live="polite"
            >
              {copyMessage}
            </p>
          ) : null}

          <div className="mt-5 grid gap-4">
            <OutputBlock
              label="Prompt"
              title="Final video prompt"
              text={result.finalPrompt}
              onCopy={() => copyToClipboard(result.finalPrompt, "final_prompt")}
              copied={copiedSection === "final_prompt"}
            />
            <OutputBlock
              label="Script"
              title="Shot-by-shot script"
              text={result.shotScript
                .map((shot) => `${shot.label} (${shot.duration}): ${shot.direction}`)
                .join("\n")}
              onCopy={() =>
                copyToClipboard(
                  result.shotScript
                    .map(
                      (shot) =>
                        `${shot.label} (${shot.duration}): ${shot.direction}`,
                    )
                    .join("\n"),
                  "shot_script",
                )
              }
              copied={copiedSection === "shot_script"}
            />
            <OutputBlock
              label="Keyframes"
              title="Keyframe image prompts"
              text={result.keyframePrompts
                .map((prompt, index) => `${index + 1}. ${prompt}`)
                .join("\n")}
              onCopy={() =>
                copyToClipboard(result.keyframePrompts.join("\n"), "keyframes")
              }
              copied={copiedSection === "keyframes"}
            />
            <OutputBlock
              label="Cleanup"
              title="Negative prompt"
              text={result.negativePrompt}
              onCopy={() => copyToClipboard(result.negativePrompt, "negative")}
              copied={copiedSection === "negative"}
            />
            <OutputBlock
              label="Audio"
              title="Voiceover or dialogue suggestion"
              text={result.dialogueSuggestion}
              onCopy={() => copyToClipboard(result.dialogueSuggestion, "dialogue")}
              copied={copiedSection === "dialogue"}
            />
            <OutputBlock
              label="Platform"
              title="Platform notes"
              text={result.platformNotes.map((note) => `- ${note}`).join("\n")}
              onCopy={() =>
                copyToClipboard(result.platformNotes.join("\n"), "platform_notes")
              }
              copied={copiedSection === "platform_notes"}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="text-sm font-semibold text-slate-950">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm text-slate-950 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function OutputBlock({
  label,
  title,
  text,
  onCopy,
  copied,
}: {
  label: string;
  title: string;
  text: string;
  onCopy: () => void;
  copied: boolean;
}) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700">
            {label}
          </p>
          <h3 className="mt-1 text-sm font-semibold text-slate-950">{title}</h3>
        </div>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
          title={`Copy ${title}`}
          aria-label={`Copy ${title}`}
        >
          <Copy aria-hidden="true" size={15} />
        </button>
      </div>
      <pre className="mt-3 whitespace-pre-wrap break-words font-mono text-[13px] leading-6 text-slate-700">
        {text}
      </pre>
      {copied ? (
        <p className="mt-2 text-xs font-semibold text-emerald-700">Copied</p>
      ) : null}
    </section>
  );
}
