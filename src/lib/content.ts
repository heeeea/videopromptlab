import type { VideoPlatform } from "./prompt-engine";

export type FaqItem = {
  question: string;
  answer: string;
};

export type PromptExample = {
  title: string;
  platform: VideoPlatform;
  idea: string;
  prompt: string;
};

export type RelatedLink = {
  href: string;
  label: string;
  description: string;
};

export type PlatformPageData = {
  slug: string;
  platform: VideoPlatform;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  problem: string;
  audience: string[];
  strengths: string[];
  examples: PromptExample[];
  tips: string[];
  commonMistakes: string[];
  faq: FaqItem[];
  relatedLinks: RelatedLink[];
};

export type LongTailPageData = {
  slug: string;
  platform: VideoPlatform;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  scenario: string;
  examples: PromptExample[];
  tips: string[];
  faq: FaqItem[];
  relatedLinks: RelatedLink[];
};

export const homepageExamples: PromptExample[] = [
  {
    title: "Rainy founder reveal",
    platform: "Kling AI",
    idea: "A founder walks through a rainy neon street while an AI assistant appears as light reflections in shop windows",
    prompt:
      "Kling AI prompt: cinematic realism, slow tracking shot, realistic light behavior, rain reflections, subject motion, detailed neon street environment, tense but hopeful mood.",
  },
  {
    title: "Solar product launch",
    platform: "Runway",
    idea: "A matte black solar battery rotates on a clean studio plinth as warm sunrise light passes across the surface",
    prompt:
      "Runway prompt: cinematic continuity, consistent product shape, controlled studio lighting, macro push-in camera movement, premium clean-tech commercial look.",
  },
  {
    title: "Tiny robot chef",
    platform: "LTX Video",
    idea: "A tiny robot chef flips one perfect pancake in a compact kitchen and celebrates with a small light blink",
    prompt:
      "LTX Video prompt: one subject, one compact kitchen, one clear action, short shot, no complex transitions, playful final frame.",
  },
];

export const promptExamples: PromptExample[] = [
  ...homepageExamples,
  {
    title: "Museum time portal",
    platform: "Veo",
    idea: "A quiet museum gallery opens into a soft blue time portal as dust particles float through a single shaft of light",
    prompt:
      "Veo prompt: natural language cinematic direction, spatial continuity, gentle camera drift, believable light shaft, restrained magical realism.",
  },
  {
    title: "ComfyUI fashion keyframe",
    platform: "ComfyUI",
    idea: "A fashion model in a reflective silver coat stands on a rooftop at dusk while wind moves the fabric",
    prompt:
      "Positive prompt: reflective silver coat, rooftop dusk, wind motion, 9:16, cinematic lens, stable identity. Negative: low quality, flicker, extra limbs, warped hands.",
  },
  {
    title: "Pika social loop",
    platform: "Pika",
    idea: "A coffee cup turns into a miniature city skyline and loops back into latte foam",
    prompt:
      "Pika prompt: strong first frame, readable transformation, playful motion, shareable final frame, warm cafe lighting, clean loop feeling.",
  },
];

export const platformPages: PlatformPageData[] = [
  {
    slug: "kling-ai-prompt-generator",
    platform: "Kling AI",
    title: "Kling AI Prompt Generator | VideoPromptLab",
    description:
      "Create Kling AI video prompts with stronger camera movement, realistic lighting, environment detail, shot scripts, keyframes, and negative prompts.",
    eyebrow: "Kling AI Prompt Generator",
    h1: "Kling AI Prompt Generator for Cinematic Motion and Realistic Detail",
    intro:
      "Kling often responds well when the prompt gives it a physical scene to simulate: a subject with a visible action, a motivated camera path, practical lighting, and environmental details that can move or reflect. This generator turns a rough idea into a Kling-ready prompt pack with a final prompt, shot script, keyframes, and negatives.",
    problem:
      "Many Kling prompts fail because they describe a mood instead of a physical shot. This tool helps you turn a loose idea into practical direction with camera movement, subject action, lighting behavior, environmental texture, and continuity guardrails that Kling can animate more reliably.",
    audience: [
      "Creators making cinematic text-to-video or image-to-video clips for social channels.",
      "Marketing teams testing product reveals, launch teasers, and founder-story visuals.",
      "Filmmakers and editors who want stronger camera language before spending generation credits.",
    ],
    strengths: [
      "Camera motion and parallax that feel intentional instead of random.",
      "Realistic light behavior, reflections, weather, and environmental texture.",
      "Subject action written as one readable visual change per clip.",
    ],
    examples: [
      homepageExamples[0],
      {
        title: "Glasshouse greenhouse reveal",
        platform: "Kling AI",
        idea: "A botanist opens a glasshouse door and rows of bioluminescent plants slowly wake up in blue-green light",
        prompt:
          "Kling AI prompt: slow dolly through humid glasshouse, realistic condensation, glowing plants reacting to the door opening, grounded botanical detail, soft blue-green light.",
      },
      {
        title: "Mountain rescue drone",
        platform: "Kling AI",
        idea: "A rescue drone rises over a snowy ridge at sunrise and scans a red emergency flare below",
        prompt:
          "Kling AI prompt: aerial tracking move, snow particles, realistic sunrise flare, visible drone motion, clear red flare target, high-altitude environment detail.",
      },
    ],
    tips: [
      "Describe one continuous camera path instead of several unrelated angles.",
      "Add physical cues such as rain, dust, cloth, reflection, steam, or light falloff.",
      "Keep the subject visible from the first frame so motion has a stable anchor.",
    ],
    commonMistakes: [
      "Asking for a full montage when one continuous shot would be more stable.",
      "Using style words without describing the subject action or camera path.",
      "Forgetting reflections, contact shadows, weather, or other physical details that help motion feel grounded.",
    ],
    faq: [
      {
        question: "What makes a good Kling AI prompt?",
        answer:
          "A strong Kling prompt describes the subject, action, camera movement, lighting, and environment as one continuous scene. Avoid asking for several disconnected events in a short clip.",
      },
      {
        question: "Should I include negative prompts for Kling AI?",
        answer:
          "Yes. Negative prompts help reduce warped anatomy, flicker, identity drift, text artifacts, and unrealistic camera jumps.",
      },
      {
        question: "Can I use image keyframes with Kling?",
        answer:
          "Yes. Keyframes are useful when you need a strong opening composition, mid-action reference, or final frame target.",
      },
    ],
    relatedLinks: [
      {
        href: "/image-to-video-prompt-generator",
        label: "Image-to-video prompt generator",
        description: "Turn a still frame into a motion plan with opening, mid-action, and final-frame guidance.",
      },
      {
        href: "/runway-prompt-generator",
        label: "Runway prompt generator",
        description: "Compare Kling motion prompts with Runway continuity-focused prompts.",
      },
      {
        href: "/blog/how-to-write-ai-video-prompts",
        label: "How to write AI video prompts",
        description: "Learn the prompt structure behind stronger AI video generations.",
      },
    ],
  },
  {
    slug: "runway-prompt-generator",
    platform: "Runway",
    title: "Runway Prompt Generator | VideoPromptLab",
    description:
      "Generate Runway video prompts focused on cinematic continuity, camera movement, lighting, subject consistency, and copy-ready shot scripts.",
    eyebrow: "Runway Prompt Generator",
    h1: "Runway Prompt Generator for Cinematic Continuity",
    intro:
      "Runway prompts work best when they read like compact direction for a camera operator and editor. The subject should remain consistent, the camera move should be named, and lighting should stay motivated by the scene. This page gives you a Runway-specific prompt builder plus examples and practical tips.",
    problem:
      "Runway generations can drift when the prompt does not define what should stay consistent. This tool writes clearer direction for subject identity, product details, eyeline, wardrobe, camera movement, motivated lighting, and the final frame, so the output feels less like a random clip and more like a planned shot.",
    audience: [
      "Creative teams making polished campaign clips, product shots, and short brand films.",
      "Editors who need continuity language before running image-to-video or text-to-video tests.",
      "Founders and marketers preparing prompts for ads, demos, or landing-page visuals.",
    ],
    strengths: [
      "Subject consistency across the whole clip.",
      "Cinematic continuity with a clear beginning, middle, and end frame.",
      "Lighting and camera movement written in production-friendly language.",
    ],
    examples: [
      homepageExamples[1],
      {
        title: "Documentary desk scene",
        platform: "Runway",
        idea: "A climate scientist marks a glass wall map while storm footage plays softly on monitors behind her",
        prompt:
          "Runway prompt: documentary handheld push-in, consistent subject and wardrobe, practical monitor light, cinematic continuity, focused but urgent mood.",
      },
      {
        title: "Luxury watch macro",
        platform: "Runway",
        idea: "A brushed steel watch emerges from shadow while tiny droplets roll across the glass",
        prompt:
          "Runway prompt: macro lens, controlled highlights, product consistency, slow reveal, premium commercial lighting, clean final hero frame.",
      },
    ],
    tips: [
      "Use terms like cinematic continuity, subject consistency, motivated lighting, and clean final frame.",
      "Mention the camera move once and make every shot support it.",
      "If the subject is a product or person, specify details that must not change.",
    ],
    commonMistakes: [
      "Leaving identity, wardrobe, or product shape unstated and hoping the model preserves them.",
      "Combining several camera moves that fight each other in one short clip.",
      "Writing a pretty mood description without a clear start pose, action, and final frame.",
    ],
    faq: [
      {
        question: "How long should a Runway prompt be?",
        answer:
          "Most Runway prompts work well as one dense paragraph plus optional negatives. Enough detail to guide the scene, but not so much that the model has to solve multiple stories at once.",
      },
      {
        question: "How do I keep a person or product consistent in Runway?",
        answer:
          "State subject consistency directly and describe stable details such as wardrobe, color, shape, pose, or product materials.",
      },
      {
        question: "Can this generator make image-to-video prompts?",
        answer:
          "Yes. Choose image-to-video as the output type and use the keyframe prompts as opening, middle, or final visual references.",
      },
    ],
    relatedLinks: [
      {
        href: "/kling-ai-prompt-generator",
        label: "Kling AI prompt generator",
        description: "Use this when you want more physical motion and environmental detail.",
      },
      {
        href: "/veo-prompt-generator",
        label: "Veo prompt generator",
        description: "Write director-style natural language prompts for cinematic scenes.",
      },
      {
        href: "/blog/best-ai-video-prompt-templates",
        label: "Best AI video prompt templates",
        description: "Copy reusable structures for product, character, and image-to-video prompts.",
      },
    ],
  },
  {
    slug: "ltx-video-prompt-generator",
    platform: "LTX Video",
    title: "LTX Video Prompt Generator | VideoPromptLab",
    description:
      "Create LTX Video prompts with short clear action beats, simple scene structure, keyframes, negative prompts, and shot-by-shot scripts.",
    eyebrow: "LTX Video Prompt Generator",
    h1: "LTX Video Prompt Generator for Short Clear Action Beats",
    intro:
      "LTX Video is strongest when the prompt asks for a short, direct, visually obvious action. Instead of building a complex montage, give it one subject, one location, and one change that can be read quickly. This generator formats ideas into LTX-friendly prompts and shot scripts.",
    problem:
      "LTX prompts often break when they try to carry too much story in too little time. This tool compresses your idea into one subject, one setting, one camera idea, and one visible change, then adds shot timing and negatives so the clip stays direct instead of becoming a confused montage.",
    audience: [
      "Creators producing fast concept tests, product transformations, or simple visual loops.",
      "Teams that need short clips for ads, thumbnails, storyboards, or social experiments.",
      "Prompt writers who want a clean structure before expanding into longer scenes.",
    ],
    strengths: [
      "Short shots with one clear action.",
      "Simple cause and effect instead of complex scene jumps.",
      "Structured prompt language that is easy to revise.",
    ],
    examples: [
      homepageExamples[2],
      {
        title: "Origami bird lift-off",
        platform: "LTX Video",
        idea: "A paper origami bird folds itself once and lifts two inches above a wooden desk",
        prompt:
          "LTX Video prompt: one desk, one origami bird, one visible self-folding action, short hold on final floating frame, no scene transition.",
      },
      {
        title: "Headphone color shift",
        platform: "LTX Video",
        idea: "A pair of white headphones on a studio table smoothly changes to deep emerald green as light sweeps across it",
        prompt:
          "LTX Video prompt: one product, single color transformation, smooth light sweep, stable studio table, clean final product frame.",
      },
    ],
    tips: [
      "Use one subject and one location for the whole clip.",
      "Write the action as a visible verb: opens, rises, turns, melts, glows, unfolds.",
      "Avoid complex camera cuts, time jumps, crowd scenes, and multiple transformations.",
    ],
    commonMistakes: [
      "Trying to fit a full scene sequence into one short generation.",
      "Describing an abstract mood without a visible verb.",
      "Adding multiple transformations when one readable change would be stronger.",
    ],
    faq: [
      {
        question: "Why are short prompts better for LTX Video?",
        answer:
          "Short prompts reduce ambiguity. LTX can focus on the subject, action, and final frame instead of guessing how to connect multiple events.",
      },
      {
        question: "Can I still make cinematic LTX prompts?",
        answer:
          "Yes. Add style, lighting, and camera direction, but keep the underlying action simple and continuous.",
      },
      {
        question: "What should I avoid in LTX prompts?",
        answer:
          "Avoid several locations, fast edits, complicated transformations, and prompts that require the model to understand a long plot.",
      },
    ],
    relatedLinks: [
      {
        href: "/ai-short-film-prompt-generator",
        label: "AI short film prompt generator",
        description: "Plan longer ideas as multiple controlled beats instead of one overloaded clip.",
      },
      {
        href: "/pika-prompt-generator",
        label: "Pika prompt generator",
        description: "Use this for playful short-form loops and transformation concepts.",
      },
      {
        href: "/ai-video-prompt-examples",
        label: "AI video prompt examples",
        description: "Browse ready-made patterns for short, clear AI video ideas.",
      },
    ],
  },
];

export const longTailPages: LongTailPageData[] = [
  {
    slug: "image-to-video-prompt-generator",
    platform: "General AI Video",
    title: "Image-to-Video Prompt Generator | VideoPromptLab",
    description:
      "Turn a still image idea into an image-to-video prompt with motion direction, camera movement, keyframes, negatives, and copy-ready output.",
    eyebrow: "Image-to-Video Prompt Generator",
    h1: "Image-to-Video Prompt Generator for Cleaner Motion",
    intro:
      "Image-to-video prompts need a different mindset from text-to-video prompts. The image already defines the first frame, so the prompt should explain what stays fixed, what moves, how the camera behaves, and where the final frame should land. This page helps you write motion directions that preserve the original composition while adding believable action.",
    scenario:
      "Use this when you already have a product render, portrait, storyboard frame, concept art, or generated image and want to animate it without losing identity, composition, or lighting.",
    examples: [
      {
        title: "Portrait with window light",
        platform: "Runway",
        idea: "A portrait of a founder at a studio desk, animated with soft window light and a subtle camera push-in",
        prompt:
          "Use the image as the first frame. Preserve face, wardrobe, desk layout, and color palette. Add a subtle push-in, soft window-light movement, gentle breathing, and no composition drift.",
      },
      {
        title: "Product hero turn",
        platform: "Kling AI",
        idea: "A matte black speaker on a concrete plinth rotates slightly as dust catches a side light",
        prompt:
          "Preserve product shape and logo placement. Animate a small clockwise turn, realistic contact shadow, drifting dust, and a final centered product frame.",
      },
      {
        title: "Fantasy key art motion",
        platform: "Pika",
        idea: "A still illustration of a floating island gains moving clouds, water shimmer, and a slow orbit",
        prompt:
          "Keep the island silhouette and art style stable. Add cloud movement, shimmering water, a smooth orbit, and a loopable final frame with no warped structures.",
      },
    ],
    tips: [
      "State what must be preserved before describing motion.",
      "Use subtle camera movement unless the image was composed for a dramatic move.",
      "Describe final-frame stability so the clip does not drift away from the source image.",
    ],
    faq: [
      {
        question: "What should an image-to-video prompt include?",
        answer:
          "Include preservation rules, motion direction, camera movement, lighting changes, and negative prompts for drift, flicker, or deformation.",
      },
      {
        question: "Should I mention the source image in the prompt?",
        answer:
          "Yes. Start by saying the input image should be used as the first frame, then list the details that must remain stable.",
      },
      {
        question: "Which platform should I use for image-to-video?",
        answer:
          "Runway, Kling, Pika, and other tools can all work. Choose based on whether you need cinematic continuity, physical motion, or a social-style loop.",
      },
    ],
    relatedLinks: [
      {
        href: "/kling-ai-prompt-generator",
        label: "Kling AI prompt generator",
        description: "Useful for physical motion, realistic light, and environment detail.",
      },
      {
        href: "/runway-prompt-generator",
        label: "Runway prompt generator",
        description: "Useful for consistency and polished image-to-video direction.",
      },
      {
        href: "/blog/how-to-write-ai-video-prompts",
        label: "AI video prompt guide",
        description: "Learn the structure behind stronger video prompts.",
      },
    ],
  },
  {
    slug: "ai-short-film-prompt-generator",
    platform: "General AI Video",
    title: "AI Short Film Prompt Generator | VideoPromptLab",
    description:
      "Create AI short film prompts with scene beats, camera direction, mood, keyframes, negative prompts, and dialogue suggestions.",
    eyebrow: "AI Short Film Prompt Generator",
    h1: "AI Short Film Prompt Generator for Story-Driven Clips",
    intro:
      "Short film prompts need more than a pretty visual idea. They need a tiny story arc, a readable character action, a camera approach, and a final image that resolves the moment. This generator helps you turn a scene idea into a compact prompt pack that can be tested across modern AI video tools without turning the clip into an overloaded montage.",
    scenario:
      "Use this for mood pieces, founder stories, speculative scenes, concept trailers, or short narrative tests where you need a beginning, middle, and ending beat.",
    examples: [
      {
        title: "Last train message",
        platform: "Veo",
        idea: "A commuter receives a glowing message on the last train home while the city lights fade outside",
        prompt:
          "Director-style prompt: one character, late-night train, glowing message reflection, slow push-in, quiet tension, final frame on the unreadable light in the window.",
      },
      {
        title: "Robot apology",
        platform: "Runway",
        idea: "A small service robot places a repaired music box on a kitchen table before sunrise",
        prompt:
          "Runway prompt: consistent robot design, warm kitchen practicals, gentle dolly, one clear action, emotional final frame, no identity drift.",
      },
      {
        title: "Desert signal",
        platform: "Kling AI",
        idea: "A scientist follows a pulsing blue signal across a desert observatory at dawn",
        prompt:
          "Kling prompt: realistic dust, dawn light, tracking camera, visible blue pulse reflecting on metal structures, grounded subject movement.",
      },
    ],
    tips: [
      "Write one scene, not an entire plot summary.",
      "Give the character one decision or action the viewer can see.",
      "Use final-frame language to make the story beat feel resolved.",
    ],
    faq: [
      {
        question: "Can AI video tools generate a full short film from one prompt?",
        answer:
          "Usually not reliably. Treat one prompt as one scene or shot, then build a short film from several controlled generations.",
      },
      {
        question: "How much story should I include?",
        answer:
          "Include only the story context needed to understand the visual action. The model still needs concrete camera, lighting, and subject instructions.",
      },
      {
        question: "Should I include dialogue?",
        answer:
          "Use short voiceover or one line of dialogue. Long dialogue is better handled in editing or voiceover tools after the visual generation.",
      },
    ],
    relatedLinks: [
      {
        href: "/veo-prompt-generator",
        label: "Veo prompt generator",
        description: "Use director-style language for cinematic narrative moments.",
      },
      {
        href: "/blog/best-ai-video-prompt-templates",
        label: "Prompt templates",
        description: "Copy structures for character, product, and story prompts.",
      },
      {
        href: "/ai-video-prompt-examples",
        label: "Prompt examples",
        description: "Browse more scene ideas and prompt patterns.",
      },
    ],
  },
  {
    slug: "comfyui-video-prompt-generator",
    platform: "ComfyUI",
    title: "ComfyUI Video Prompt Generator | VideoPromptLab",
    description:
      "Write ComfyUI video prompts with positive prompts, motion prompts, negative prompts, keyframe guidance, and workflow-friendly structure.",
    eyebrow: "ComfyUI Video Prompt Generator",
    h1: "ComfyUI Video Prompt Generator for Workflow-Friendly Prompts",
    intro:
      "ComfyUI video workflows are easier to tune when prompt sections are separated. A single paragraph can work, but positive prompt, motion prompt, keyframe guidance, and negative prompt blocks make it clearer what each node or generation stage should control. This page formats ideas for ComfyUI-style video and image-to-video pipelines.",
    scenario:
      "Use this when building node-based workflows where you need reusable prompt blocks for subject, scene, camera, lighting, motion, and cleanup negatives.",
    examples: [
      {
        title: "Rooftop fashion motion",
        platform: "ComfyUI",
        idea: "A model in a reflective silver coat on a rooftop at dusk while wind moves the fabric",
        prompt:
          "Positive: reflective silver coat, rooftop dusk, cinematic lens, stable identity. Motion: wind-driven fabric, subtle camera drift. Negative: flicker, extra limbs, warped hands.",
      },
      {
        title: "Mechanical flower macro",
        platform: "ComfyUI",
        idea: "A brass mechanical flower opens petal by petal under a warm macro light",
        prompt:
          "Positive: brass petals, macro lens, warm light falloff, detailed mechanism. Motion: petals open sequentially. Negative: melted metal, jitter, low detail.",
      },
      {
        title: "Neon alley keyframes",
        platform: "ComfyUI",
        idea: "A cyclist passes through a rainy neon alley with reflections moving across the pavement",
        prompt:
          "Positive: rainy alley, neon reflections, cyclist silhouette, cinematic depth. Motion: left-to-right pass, reflection shimmer. Negative: identity drift, smear, text artifacts.",
      },
    ],
    tips: [
      "Keep positive, motion, and negative prompts separated.",
      "Use keyframe prompts to anchor opening, mid-action, and final frames.",
      "Name temporal problems directly, such as flicker, jitter, smear, and identity drift.",
    ],
    faq: [
      {
        question: "Why separate ComfyUI prompt blocks?",
        answer:
          "Separated blocks make node-based workflows easier to tune because subject detail, motion, and cleanup constraints can be adjusted independently.",
      },
      {
        question: "Can I use these prompts outside ComfyUI?",
        answer:
          "Yes. The structure is useful for any workflow where you want positive, motion, and negative guidance separated.",
      },
      {
        question: "What negatives matter most for video workflows?",
        answer:
          "Temporal flicker, inconsistent denoise, jitter, smear, warped hands, extra limbs, text artifacts, and identity drift are common cleanup targets.",
      },
    ],
    relatedLinks: [
      {
        href: "/image-to-video-prompt-generator",
        label: "Image-to-video prompt generator",
        description: "Plan motion from generated still frames or key art.",
      },
      {
        href: "/pika-prompt-generator",
        label: "Pika prompt generator",
        description: "Compare workflow prompts with short-form social prompts.",
      },
      {
        href: "/blog/best-ai-video-prompt-templates",
        label: "Best prompt templates",
        description: "Reuse positive, motion, and negative prompt structures.",
      },
    ],
  },
  {
    slug: "pika-prompt-generator",
    platform: "Pika",
    title: "Pika Prompt Generator | VideoPromptLab",
    description:
      "Generate Pika prompts for short social clips, playful transformations, loopable video ideas, keyframes, and negative prompts.",
    eyebrow: "Pika Prompt Generator",
    h1: "Pika Prompt Generator for Social Video Loops and Transformations",
    intro:
      "Pika prompts often work best when they are punchy, visual, and easy to read on a phone screen. This page helps you turn an idea into a clear first frame, a single transformation or action beat, and a final frame that feels shareable. It is useful for playful loops, product moments, surreal transitions, and short creator experiments.",
    scenario:
      "Use this when you want a short-form video idea with a strong hook, simple motion, and a final frame that can loop or work as a thumbnail.",
    examples: [
      promptExamples[5],
      {
        title: "Sneaker splash reveal",
        platform: "Pika",
        idea: "A white sneaker steps into a shallow puddle and the splash turns into neon paint",
        prompt:
          "Pika prompt: readable first frame, one splash transformation, bright neon paint, low camera angle, clean final product frame, loopable social beat.",
      },
      {
        title: "Book portal loop",
        platform: "Pika",
        idea: "An open book on a desk turns its page into a tiny moving ocean scene",
        prompt:
          "Pika prompt: cozy desk, page transforms into miniature ocean, playful camera drift, strong silhouette, final frame loops back to the book.",
      },
    ],
    tips: [
      "Make the first frame obvious before adding the visual surprise.",
      "Describe one transformation from start state to end state.",
      "Keep background detail simple so the action reads on mobile.",
    ],
    faq: [
      {
        question: "What kinds of prompts work well in Pika?",
        answer:
          "Clear transformations, playful product moments, simple loops, and bold first frames tend to work well.",
      },
      {
        question: "Should Pika prompts be long?",
        answer:
          "They should be specific but not overloaded. Give the subject, action, camera, style, and final frame.",
      },
      {
        question: "How do I make a Pika prompt more loopable?",
        answer:
          "Describe a final frame that visually relates back to the opening frame, and avoid complex story progressions.",
      },
    ],
    relatedLinks: [
      {
        href: "/ltx-video-prompt-generator",
        label: "LTX Video prompt generator",
        description: "Use this for short, direct action beats.",
      },
      {
        href: "/image-to-video-prompt-generator",
        label: "Image-to-video prompts",
        description: "Animate a still frame with clearer motion instructions.",
      },
      {
        href: "/ai-video-prompt-examples",
        label: "Prompt examples",
        description: "Browse more social and cinematic prompt patterns.",
      },
    ],
  },
  {
    slug: "veo-prompt-generator",
    platform: "Veo",
    title: "Veo Prompt Generator | VideoPromptLab",
    description:
      "Create Veo prompts with director-style natural language, cinematic pacing, scene continuity, keyframes, and negative prompts.",
    eyebrow: "Veo Prompt Generator",
    h1: "Veo Prompt Generator for Director-Style AI Video Prompts",
    intro:
      "Veo prompts can read more like compact film direction than rigid syntax. The strongest prompts still need concrete visual choices: who or what is on screen, what changes, how the camera moves, how the light supports the mood, and what final frame resolves the moment. This page helps shape those ideas into a clean prompt pack.",
    scenario:
      "Use this for cinematic brand films, speculative scenes, narrative beats, realistic environments, and natural language video direction.",
    examples: [
      promptExamples[3],
      {
        title: "Quiet lab sunrise",
        platform: "Veo",
        idea: "A researcher watches a small prototype glow for the first time as sunrise crosses the lab floor",
        prompt:
          "Veo prompt: director-style natural language, quiet lab, sunrise light movement, slow push-in, believable blocking, restrained emotional payoff.",
      },
      {
        title: "Coastal delivery drone",
        platform: "Veo",
        idea: "A delivery drone descends toward a coastal village market as flags move in the morning wind",
        prompt:
          "Veo prompt: cinematic aerial descent, natural wind cues, consistent village geography, warm morning light, final frame on the drone landing.",
      },
    ],
    tips: [
      "Write the prompt like a concise director note.",
      "Include pacing, blocking, lighting, and final frame instead of only style words.",
      "Use natural language, but keep the visual action concrete.",
    ],
    faq: [
      {
        question: "How should I write a Veo prompt?",
        answer:
          "Use natural language with clear visual direction: subject, action, camera movement, lighting, mood, continuity, and final frame.",
      },
      {
        question: "Can Veo prompts be cinematic without technical jargon?",
        answer:
          "Yes. Director-style language often works well when it describes the visual moment clearly and avoids vague mood-only phrasing.",
      },
      {
        question: "Should I include negative prompts for Veo?",
        answer:
          "Use concise negatives for spatial discontinuity, random style shifts, implausible physics, flicker, and identity drift.",
      },
    ],
    relatedLinks: [
      {
        href: "/ai-short-film-prompt-generator",
        label: "AI short film prompt generator",
        description: "Shape a story beat into a compact scene prompt.",
      },
      {
        href: "/runway-prompt-generator",
        label: "Runway prompt generator",
        description: "Compare director-style prompts with continuity-focused prompts.",
      },
      {
        href: "/blog/how-to-write-ai-video-prompts",
        label: "How to write AI video prompts",
        description: "Learn the foundation for stronger video prompt writing.",
      },
    ],
  },
];

export function getPlatformPageBySlug(slug: string): PlatformPageData {
  const page = platformPages.find((item) => item.slug === slug);

  if (!page) {
    throw new Error(`Missing platform page content for ${slug}`);
  }

  return page;
}

export function getLongTailPageBySlug(slug: string): LongTailPageData {
  const page = longTailPages.find((item) => item.slug === slug);

  if (!page) {
    throw new Error(`Missing long-tail page content for ${slug}`);
  }

  return page;
}

export const homeFaq: FaqItem[] = [
  {
    question: "Is VideoPromptLab free to use?",
    answer:
      "Yes. The MVP uses local templates in your browser and does not require a paid AI API. A future Pro plan may add batch generation, saved prompt packs, exports, and advanced styles.",
  },
  {
    question: "Does the generator call OpenAI or another model?",
    answer:
      "Not in this MVP. The prompt engine runs from local TypeScript templates, so it is fast, predictable, and easy to inspect. The code is structured so an API route can be added later.",
  },
  {
    question: "Which AI video platforms are supported?",
    answer:
      "The tool includes templates for Kling AI, Runway, LTX Video, Pika, Veo, ComfyUI, and a general AI video format.",
  },
  {
    question: "Can I use these prompts commercially?",
    answer:
      "You can use the generated text as a starting point, but always review the terms of the AI video platform you use and check rights for any uploaded images, logos, voices, or characters.",
  },
];
