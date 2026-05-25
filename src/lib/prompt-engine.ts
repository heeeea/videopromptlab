export type VideoPlatform =
  | "Kling AI"
  | "Runway"
  | "LTX Video"
  | "Pika"
  | "Veo"
  | "ComfyUI"
  | "General AI Video";

export type PromptGeneratorInput = {
  idea: string;
  style: string;
  duration: string;
  aspectRatio: string;
  platform: VideoPlatform;
  dialogueLanguage: string;
  cameraStyle: string;
  mood: string;
  outputType: string;
};

export type Shot = {
  label: string;
  duration: string;
  direction: string;
};

export type PromptGeneratorOutput = {
  finalPrompt: string;
  shotScript: Shot[];
  keyframePrompts: string[];
  negativePrompt: string;
  dialogueSuggestion: string;
  platformNotes: string[];
  copyText: string;
};

export const videoPlatforms: VideoPlatform[] = [
  "Kling AI",
  "Runway",
  "LTX Video",
  "Pika",
  "Veo",
  "ComfyUI",
  "General AI Video",
];

type PlatformTemplate = {
  finalPrompt: string;
  platformNotes: string[];
  negativeAdditions: string[];
};

const DEFAULT_IDEA =
  "A solo creator discovers a glowing AI video console in a quiet studio";

const platformTemplateMap: Record<
  VideoPlatform,
  (input: PromptGeneratorInput) => PlatformTemplate
> = {
  "Kling AI": buildKlingTemplate,
  Runway: buildRunwayTemplate,
  "LTX Video": buildLtxTemplate,
  Pika: buildPikaTemplate,
  Veo: buildVeoTemplate,
  ComfyUI: buildComfyTemplate,
  "General AI Video": buildGeneralTemplate,
};

export function generateVideoPrompt(
  input: PromptGeneratorInput,
): PromptGeneratorOutput {
  const normalizedInput = normalizeInput(input);
  const template = platformTemplateMap[normalizedInput.platform](normalizedInput);
  const shotScript = buildShotScript(normalizedInput);
  const keyframePrompts = buildKeyframePrompts(normalizedInput);
  const negativePrompt = buildNegativePrompt(template.negativeAdditions);
  const dialogueSuggestion = buildDialogueSuggestion(normalizedInput);
  const outputWithoutCopy = {
    finalPrompt: template.finalPrompt,
    shotScript,
    keyframePrompts,
    negativePrompt,
    dialogueSuggestion,
    platformNotes: template.platformNotes,
  };

  return {
    ...outputWithoutCopy,
    copyText: formatCopyText(outputWithoutCopy),
  };
}

function normalizeInput(input: PromptGeneratorInput): PromptGeneratorInput {
  return {
    idea: clean(input.idea) || DEFAULT_IDEA,
    style: clean(input.style) || "cinematic realism",
    duration: clean(input.duration) || "10 seconds",
    aspectRatio: clean(input.aspectRatio) || "16:9",
    platform: input.platform || "General AI Video",
    dialogueLanguage: clean(input.dialogueLanguage) || "English",
    cameraStyle: clean(input.cameraStyle) || "smooth tracking shot",
    mood: clean(input.mood) || "focused and cinematic",
    outputType: clean(input.outputType) || "complete prompt pack",
  };
}

function clean(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function buildKlingTemplate(input: PromptGeneratorInput): PlatformTemplate {
  return {
    finalPrompt: [
      `Kling AI video prompt for a ${input.duration} ${input.aspectRatio} clip: ${input.idea}.`,
      `Use ${input.style} with ${input.mood} emotional tone, realistic light behavior, grounded reflections, tactile textures, and strong environment detail that can be understood from the first frame.`,
      `Camera: ${input.cameraStyle}, with clear foreground-to-background depth, natural parallax, motivated lens drift, and visible subject motion that follows a believable physical path.`,
      "Action: keep the main subject readable in every moment, let the environment react subtly to movement, and avoid abrupt scene jumps.",
      "Scene mechanics: describe weather, dust, fabric, reflections, contact shadows, and light falloff as practical cues so Kling has physical details to animate rather than a static mood board.",
      "Continuity: preserve the same subject scale, wardrobe or product details, and spatial relationship from the opening frame through the final hold.",
      `Output goal: ${input.outputType}.`,
    ].join(" "),
    platformNotes: [
      "Best for motion-rich prompts with clear subject action.",
      "Mention realistic light, environment detail, and camera path.",
      "Avoid asking for too many separate events in one shot.",
    ],
    negativeAdditions: [
      "floaty physics",
      "unmotivated camera teleport",
      "inconsistent reflections",
    ],
  };
}

function buildRunwayTemplate(input: PromptGeneratorInput): PlatformTemplate {
  return {
    finalPrompt: [
      `Runway video prompt: Create a ${input.duration} ${input.aspectRatio} scene about ${input.idea}.`,
      `Prioritize cinematic continuity, subject consistency, coherent eyeline, and stable wardrobe or object details across the full clip.`,
      `Visual style: ${input.style}; mood: ${input.mood}; lighting: motivated cinematic lighting with natural contrast and controlled highlights.`,
      `Camera movement: ${input.cameraStyle}; keep framing intentional, with a clean start pose, readable middle action, and satisfying end frame.`,
      "Continuity guardrails: maintain the same character identity, product shape, color palette, and screen direction; avoid sudden edits, composition jumps, or unexplained style changes.",
      "Editorial feel: treat the clip like one polished shot from a commercial or short film, with a precise beginning frame, one central action beat, and a final frame that could be used as the thumbnail.",
      `Deliver as ${input.outputType}.`,
    ].join(" "),
    platformNotes: [
      "Use camera movement language and continuity constraints.",
      "State subject consistency explicitly for Runway generations.",
      "Describe lighting as motivated by the scene.",
    ],
    negativeAdditions: [
      "identity drift",
      "wardrobe changes",
      "jump cuts",
      "broken continuity",
    ],
  };
}

function buildLtxTemplate(input: PromptGeneratorInput): PlatformTemplate {
  return {
    finalPrompt: [
      `LTX Video prompt: ${input.idea}.`,
      `Make one single clear action happen in a ${input.duration} ${input.aspectRatio} shot sequence.`,
      `Use simple cause and effect: start with the subject visible, perform the action, then hold on a clean final frame.`,
      `Style: ${input.style}. Mood: ${input.mood}. Camera: ${input.cameraStyle}.`,
      "Shot logic: keep one subject, one location, one camera idea, and one visible change. The viewer should understand the start state, the action, and the result without needing context from another scene.",
      "Avoid complex transitions, multiple locations, crowded choreography, time jumps, background subplots, or simultaneous transformations. If more story is needed, split it into separate clips instead of overloading this generation.",
      `Deliver the result as ${input.outputType} with concise but concrete visual instructions.`,
    ].join(" "),
    platformNotes: [
      "LTX Video works best with short shots and direct action beats.",
      "Keep the prompt structured and avoid complex jumps.",
      "Use one subject, one location, and one visible change.",
    ],
    negativeAdditions: [
      "multi-location montage",
      "ambiguous action",
      "overcrowded frame",
      "rapid scene change",
    ],
  };
}

function buildPikaTemplate(input: PromptGeneratorInput): PlatformTemplate {
  return {
    finalPrompt: [
      `Pika video prompt for ${input.duration} in ${input.aspectRatio}: ${input.idea}.`,
      `Create a polished, expressive ${input.style} clip with ${input.mood} energy.`,
      `Camera: ${input.cameraStyle}; motion should feel playful but physically readable.`,
      "Emphasize a strong first frame, a clear transformation or action beat, and a shareable final frame.",
      "Design it as a loopable social beat: the opening image should be instantly readable on a phone screen, the middle should contain one satisfying visual surprise, and the last frame should feel clean enough to replay or cut into a short-form edit.",
      "Keep the subject charming and simple, with bold silhouette, readable color contrast, and no extra background business competing with the action.",
      "If the idea includes a transformation, describe the start state and end state clearly so the motion does not become a messy morph.",
      `Output type: ${input.outputType}.`,
    ].join(" "),
    platformNotes: [
      "Pika prompts benefit from punchy visual action and strong first frames.",
      "Use concise motion instructions.",
      "Make the final frame memorable enough for social previews.",
    ],
    negativeAdditions: [
      "rubbery anatomy",
      "messy transformation",
      "unreadable first frame",
    ],
  };
}

function buildVeoTemplate(input: PromptGeneratorInput): PlatformTemplate {
  return {
    finalPrompt: [
      `Veo director-style natural language brief: Produce a ${input.duration} ${input.aspectRatio} cinematic video of ${input.idea}.`,
      `Use natural language direction with ${input.style}, ${input.mood} pacing, believable sound-stage logic, and filmic scene continuity.`,
      `Camera style: ${input.cameraStyle}; include natural motion cues, motivated lighting, and a clear beginning, middle, and end.`,
      "Keep character behavior plausible and preserve spatial continuity throughout the shot.",
      "Describe the scene like a concise director note: what the audience sees first, what changes on screen, how the light and camera support the emotion, and where the final frame settles.",
      "Avoid over-specifying technical jargon; give Veo a coherent film moment with believable blocking, consistent screen direction, natural environmental sound cues, and a restrained emotional arc.",
      `Output as ${input.outputType}.`,
    ].join(" "),
    platformNotes: [
      "Veo prompts can be written like compact director notes.",
      "Include continuity, pacing, lighting, and natural motion cues.",
      "Specify the emotional arc without overloading visual detail.",
    ],
    negativeAdditions: [
      "implausible physics",
      "spatial discontinuity",
      "random style shift",
    ],
  };
}

function buildComfyTemplate(input: PromptGeneratorInput): PlatformTemplate {
  const positive = [
    input.idea,
    `${input.style}, ${input.mood} mood`,
    `${input.cameraStyle}, ${input.aspectRatio}`,
    "detailed subject, coherent scene geometry, realistic light falloff",
    "workflow-friendly video keyframe prompt, stable identity, clean temporal motion",
  ].join(", ");

  return {
    finalPrompt: [
      "ComfyUI workflow-friendly prompt:",
      `Positive prompt: ${positive}.`,
      "Motion prompt: keep the subject consistent between frames, use readable motion vectors, preserve lighting direction, and avoid sudden composition changes.",
      "Keyframe guidance: generate an opening frame with a clean silhouette, a mid-action frame that shows the motion path, and a final frame with stable composition and no extra artifacts.",
      "Workflow note: keep subject, scene, lens, lighting, style, motion, and negatives separated so each node or stage can be tuned without rewriting the whole prompt.",
      `Duration target: ${input.duration}. Output type: ${input.outputType}.`,
    ].join(" "),
    platformNotes: [
      "ComfyUI benefits from separated positive, motion, and negative prompt blocks.",
      "Use workflow-friendly nouns for subject, scene, lens, light, and style.",
      "Keep temporal consistency instructions close to the positive prompt.",
    ],
    negativeAdditions: [
      "low quality",
      "bad anatomy",
      "extra limbs",
      "temporal flicker",
      "inconsistent denoise",
    ],
  };
}

function buildGeneralTemplate(input: PromptGeneratorInput): PlatformTemplate {
  return {
    finalPrompt: [
      `General AI Video prompt. Universal prompt structure: Create a ${input.duration} ${input.aspectRatio} video about ${input.idea}.`,
      `Style: ${input.style}; mood: ${input.mood}; camera: ${input.cameraStyle}.`,
      "Use a clear subject, readable action, natural lighting, coherent spatial continuity, and a final frame that resolves the idea.",
      "Structure the clip around one visual job: introduce the subject, show one action or transformation, let the camera support that action, and end on a frame that communicates the concept without needing captions.",
      "Add enough concrete detail to guide any model, including subject appearance, setting, movement direction, light source, atmosphere, and what must remain consistent.",
      "Keep it portable across tools by avoiding proprietary syntax unless a platform requires it.",
      `Prepare the result as ${input.outputType}.`,
    ].join(" "),
    platformNotes: [
      "Use this version when you are moving between multiple AI video tools.",
      "Keep subject, action, camera, lighting, and mood in one readable paragraph.",
      "Add tool-specific constraints before generating.",
    ],
    negativeAdditions: [
      "generic stock look",
      "unclear subject",
      "random camera shake",
    ],
  };
}

function buildShotScript(input: PromptGeneratorInput): Shot[] {
  const durations = splitDuration(input.duration, 4);

  if (input.platform === "LTX Video") {
    return [
      {
        label: "Shot 1",
        duration: `${durations[0]} sec`,
        direction: `Establish the subject and location immediately: ${input.idea}. Keep the frame simple and readable.`,
      },
      {
        label: "Shot 2",
        duration: `${durations[1]} sec`,
        direction: `Begin the single clear action with ${input.cameraStyle}; no location change.`,
      },
      {
        label: "Shot 3",
        duration: `${durations[2]} sec`,
        direction:
          "Show the action reaching its visible result with stable lighting and no extra plot beats.",
      },
      {
        label: "Shot 4",
        duration: `${durations[3]} sec`,
        direction: `Hold the final frame in a ${input.mood} mood so the clip resolves cleanly.`,
      },
    ];
  }

  return [
    {
      label: "Shot 1",
      duration: `${durations[0]} sec`,
      direction: `Opening frame: introduce ${input.idea} with ${input.style} texture and a ${input.mood} tone.`,
    },
    {
      label: "Shot 2",
      duration: `${durations[1]} sec`,
      direction: `Camera begins ${input.cameraStyle}; the subject performs the first clear action while the background remains coherent.`,
    },
    {
      label: "Shot 3",
      duration: `${durations[2]} sec`,
      direction:
        "Escalate the visual beat with stronger light contrast, controlled motion, and consistent subject details.",
    },
    {
      label: "Shot 4",
      duration: `${durations[3]} sec`,
      direction: `End on a memorable final frame that preserves the ${input.aspectRatio} composition and resolves the idea.`,
    },
  ];
}

function buildKeyframePrompts(input: PromptGeneratorInput): string[] {
  return [
    `Keyframe 1, ${input.aspectRatio}: ${input.idea}, opening composition, ${input.style}, ${input.mood}, clean subject silhouette, detailed environment, natural lighting.`,
    `Keyframe 2, ${input.aspectRatio}: mid-action moment, ${input.cameraStyle}, visible motion direction, consistent subject identity, cinematic depth, controlled highlights.`,
    `Keyframe 3, ${input.aspectRatio}: final resolved frame, emotional payoff, ${input.style}, stable composition, no clutter, strong thumbnail readability.`,
  ];
}

function buildNegativePrompt(additions: string[]): string {
  const baseNegatives = [
    "low quality",
    "blurry",
    "warped hands",
    "extra fingers",
    "distorted faces",
    "text artifacts",
    "watermark",
    "logo",
    "jitter",
    "flicker",
    "melted objects",
    "inconsistent anatomy",
  ];

  return Array.from(new Set([...baseNegatives, ...additions])).join(", ");
}

function buildDialogueSuggestion(input: PromptGeneratorInput): string {
  if (input.dialogueLanguage.toLowerCase() === "no dialogue") {
    return "No spoken dialogue. Use subtle room tone, movement sounds, and a short music rise that matches the visual turn.";
  }

  return `${input.dialogueLanguage} voiceover: "This is the moment an ordinary idea starts moving like a finished film." Keep the delivery ${input.mood}, concise, and under the visual rhythm of the shot.`;
}

function splitDuration(duration: string, parts: number): number[] {
  const match = duration.match(/\d+/);
  const total = match ? Math.max(Number(match[0]), parts) : 12;
  const base = Math.floor(total / parts);
  const remainder = total % parts;

  return Array.from({ length: parts }, (_, index) =>
    index < remainder ? base + 1 : base,
  );
}

function formatCopyText(output: Omit<PromptGeneratorOutput, "copyText">): string {
  return [
    "FINAL VIDEO PROMPT",
    output.finalPrompt,
    "",
    "SHOT-BY-SHOT SCRIPT",
    ...output.shotScript.map(
      (shot) => `${shot.label} (${shot.duration}): ${shot.direction}`,
    ),
    "",
    "KEYFRAME IMAGE PROMPTS",
    ...output.keyframePrompts.map((prompt, index) => `${index + 1}. ${prompt}`),
    "",
    "NEGATIVE PROMPT",
    output.negativePrompt,
    "",
    "VOICEOVER OR DIALOGUE SUGGESTION",
    output.dialogueSuggestion,
    "",
    "PLATFORM NOTES",
    ...output.platformNotes.map((note) => `- ${note}`),
  ].join("\n");
}
