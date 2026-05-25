import { describe, expect, it } from "vitest";
import {
  generateVideoPrompt,
  type PromptGeneratorInput,
} from "./prompt-engine";

const baseInput: PromptGeneratorInput = {
  idea: "A founder walks through a rainy neon street while an AI assistant appears as light reflections in shop windows",
  style: "cinematic realism",
  duration: "12 seconds",
  aspectRatio: "16:9",
  platform: "Kling AI",
  dialogueLanguage: "English",
  cameraStyle: "slow tracking shot",
  mood: "tense but hopeful",
  outputType: "complete prompt pack",
};

describe("generateVideoPrompt", () => {
  it("returns a complete prompt pack with copy-ready text", () => {
    const result = generateVideoPrompt(baseInput);

    expect(result.finalPrompt).toContain("rainy neon street");
    expect(result.shotScript).toHaveLength(4);
    expect(result.keyframePrompts).toHaveLength(3);
    expect(result.negativePrompt).toContain("warped hands");
    expect(result.dialogueSuggestion).toContain("English");
    expect(result.copyText).toContain("FINAL VIDEO PROMPT");
    expect(result.copyText).toContain("SHOT-BY-SHOT SCRIPT");
  });

  it("uses a Kling AI template focused on motion, lighting, and environment detail", () => {
    const result = generateVideoPrompt(baseInput);

    expect(result.platformNotes.join(" ")).toContain("motion");
    expect(result.finalPrompt).toContain("realistic light");
    expect(result.finalPrompt).toContain("slow tracking shot");
    expect(result.finalPrompt).toContain("environment detail");
  });

  it("uses a Runway template focused on cinematic continuity and subject consistency", () => {
    const result = generateVideoPrompt({
      ...baseInput,
      platform: "Runway",
      cameraStyle: "handheld push-in",
    });

    expect(result.finalPrompt).toContain("cinematic continuity");
    expect(result.finalPrompt).toContain("subject consistency");
    expect(result.platformNotes.join(" ")).toContain("camera movement");
  });

  it("uses an LTX Video template with short direct action beats", () => {
    const result = generateVideoPrompt({
      ...baseInput,
      platform: "LTX Video",
      duration: "8 seconds",
    });

    expect(result.finalPrompt).toContain("single clear action");
    expect(result.shotScript.every((shot) => shot.duration.includes("sec"))).toBe(
      true,
    );
    expect(result.platformNotes.join(" ")).toContain("short shots");
  });

  it("uses a ComfyUI template with positive and negative workflow-friendly prompts", () => {
    const result = generateVideoPrompt({
      ...baseInput,
      platform: "ComfyUI",
      aspectRatio: "9:16",
    });

    expect(result.finalPrompt).toContain("Positive prompt:");
    expect(result.finalPrompt).toContain("workflow-friendly");
    expect(result.negativePrompt).toContain("low quality");
    expect(result.keyframePrompts[0]).toContain("9:16");
  });

  it("generates detailed platform-specific prompts rather than short generic output", () => {
    const platforms = [
      "Kling AI",
      "Runway",
      "LTX Video",
      "Pika",
      "Veo",
      "ComfyUI",
      "General AI Video",
    ] as const;

    const outputs = platforms.map((platform) =>
      generateVideoPrompt({ ...baseInput, platform }),
    );

    expect(outputs.every((output) => output.finalPrompt.split(/\s+/).length > 90))
      .toBe(true);
    expect(outputs.find((output) => output.finalPrompt.includes("Pika"))?.finalPrompt)
      .toContain("loopable social beat");
    expect(outputs.find((output) => output.finalPrompt.includes("Veo"))?.finalPrompt)
      .toContain("director-style natural language brief");
    expect(
      outputs.find((output) => output.finalPrompt.includes("General AI Video"))
        ?.finalPrompt,
    ).toContain("Universal prompt structure");
  });

  it("keeps empty ideas useful for templates while the UI can show a friendly warning", () => {
    const result = generateVideoPrompt({ ...baseInput, idea: "   " });

    expect(result.finalPrompt).toContain("A solo creator discovers");
    expect(result.finalPrompt.split(/\s+/).length).toBeGreaterThan(90);
  });
});
