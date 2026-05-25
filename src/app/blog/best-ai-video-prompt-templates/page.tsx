import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "@/components/article-layout";
import { FAQ } from "@/components/faq";
import { createMetadata } from "@/lib/site";

const faq = [
  {
    question: "What is the best AI video prompt template?",
    answer:
      "The best template depends on the job. Product reveals need material, light, and final frame detail. Character clips need identity and action consistency. ComfyUI workflows need separated positive, motion, and negative prompt blocks.",
  },
  {
    question: "Should templates be reused exactly?",
    answer:
      "No. Use templates as structure. Replace subject, action, environment, camera, mood, and platform constraints so the prompt matches your actual clip.",
  },
  {
    question: "Do templates work for image-to-video prompts?",
    answer:
      "Yes. Image-to-video prompts often work better when the opening image is supported by a motion prompt, final frame direction, and negative prompt.",
  },
];

export const metadata: Metadata = createMetadata({
  title: "Best AI Video Prompt Templates for Creators and Marketers",
  description:
    "Copy and adapt practical AI video prompt templates for product reveals, character action, image-to-video, social loops, LTX Video, and ComfyUI workflows.",
  path: "/blog/best-ai-video-prompt-templates",
});

export default function BestAiVideoPromptTemplatesPage() {
  return (
    <ArticleLayout
      eyebrow="Templates"
      title="Best AI Video Prompt Templates for Creators and Marketers"
      description="Reusable prompt structures for getting cleaner motion, stronger composition, and more predictable AI video generations."
    >
      <section>
        <p>
          Templates are useful because they stop you from starting with a blank
          prompt box. They also remind you to include the parts that video
          models need most: subject, action, camera, lighting, mood,
          consistency, and negative constraints. A good template is not a rigid
          script. It is a production checklist written in prompt form.
        </p>
        <p className="mt-5">
          The templates below are written for practical use across tools such
          as{" "}
          <Link
            href="/kling-ai-prompt-generator"
            className="font-semibold text-emerald-700 hover:text-emerald-900"
          >
            Kling AI
          </Link>
          ,{" "}
          <Link
            href="/runway-prompt-generator"
            className="font-semibold text-emerald-700 hover:text-emerald-900"
          >
            Runway
          </Link>
          ,{" "}
          <Link
            href="/ltx-video-prompt-generator"
            className="font-semibold text-emerald-700 hover:text-emerald-900"
          >
            LTX Video
          </Link>
          , Pika, Veo, and ComfyUI. Copy the structure, replace the bracketed
          details with your own idea, then test. If the first result is close
          but not right, simplify the action before adding more style words.
        </p>
      </section>

      <section>
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
          1. Cinematic product reveal template
        </h2>
        <p className="mt-4">
          Product reveal prompts need material detail, stable shape, and a final
          frame that can work as a thumbnail. The model should know what the
          product is, how the light moves, and what must not change.
        </p>
        <pre className="mt-4 whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-6 text-slate-700">
{`Create a [duration] [aspect ratio] cinematic product video of [product] on [surface or set].
The product remains consistent in shape, color, logo placement, and material.
Camera: [macro dolly / slow orbit / push-in].
Lighting: [specific motivated light source] moves across [material detail].
Action: [one clear reveal or transformation].
Final frame: clean hero composition with the product centered and readable.
Negative prompt: low quality, warped geometry, incorrect text, logo distortion, flicker, random camera shake.`}
        </pre>
        <p className="mt-4">
          This template works especially well for Runway, Veo, and general
          commercial prompts. For Kling, add more physical environment cues such
          as dust, reflection, steam, droplets, or practical light movement.
        </p>
      </section>

      <section>
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
          2. Character action template
        </h2>
        <p className="mt-4">
          Character prompts fail when the person changes identity, wardrobe, or
          pose logic during the clip. Use a template that locks the character
          and gives them one action to perform.
        </p>
        <pre className="mt-4 whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-6 text-slate-700">
{`Create a [duration] video of [character description] in [location].
The character keeps the same face, hairstyle, outfit, and proportions throughout.
Action: [one visible action with a beginning, middle, and end].
Camera: [tracking / handheld / locked shot] that keeps the subject readable.
Lighting and mood: [specific source] with [emotional tone].
End on [final pose or visual resolution].
Negative prompt: identity drift, extra fingers, warped hands, distorted face, wardrobe changes, flicker.`}
        </pre>
        <p className="mt-4">
          If the model struggles, remove secondary characters and background
          events. One clear action in one place is more reliable than a crowded
          scene with several story beats.
        </p>
      </section>

      <section>
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
          3. Image-to-video motion template
        </h2>
        <p className="mt-4">
          Image-to-video prompting is about animating a still frame without
          destroying it. The opening image already defines composition, so your
          motion prompt should describe what changes and what stays fixed.
        </p>
        <pre className="mt-4 whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-6 text-slate-700">
{`Use the input image as the first frame.
Preserve the main subject, composition, color palette, and identity.
Animate only [specific motion: fabric moving, light sweep, camera push-in, steam rising].
Camera: subtle [movement] with no abrupt crop changes.
Lighting: keep the same direction while adding [small dynamic change].
Final frame: [describe the desired ending].
Negative prompt: composition drift, subject deformation, flicker, low quality, sudden zoom, warped anatomy.`}
        </pre>
        <p className="mt-4">
          This structure is useful for Pika, Runway image-to-video, Kling
          image-to-video, and ComfyUI workflows that use generated keyframes.
        </p>
      </section>

      <section>
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
          4. LTX Video short action template
        </h2>
        <p className="mt-4">
          LTX Video prompts are often strongest when they are short and direct.
          Instead of asking for a montage, ask for one visual change that can be
          completed in a few seconds.
        </p>
        <pre className="mt-4 whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-6 text-slate-700">
{`LTX Video prompt: [subject] in [single location].
Make one single clear action happen: [visible action].
Start with the subject fully visible.
Perform the action with [simple camera style].
Hold on a clean final frame showing [result].
Avoid complex transitions, multiple locations, crowded choreography, and time jumps.`}
        </pre>
        <p className="mt-4">
          Use verbs that are easy to visualize: opens, folds, rises, turns,
          slides, glows, melts, reveals, or transforms. If you need more story,
          generate several short clips rather than forcing one prompt to carry
          the whole sequence.
        </p>
      </section>

      <section>
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
          5. ComfyUI workflow prompt template
        </h2>
        <p className="mt-4">
          ComfyUI users often need prompt blocks that can move through a larger
          workflow. Separate positive, motion, and negative prompts so each part
          can be tuned independently.
        </p>
        <pre className="mt-4 whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-6 text-slate-700">
{`Positive prompt:
[subject], [scene], [style], [lens or camera], [lighting], [mood], [aspect ratio], detailed subject, coherent scene geometry, clean composition

Motion prompt:
Preserve subject identity between frames, [specific movement], stable lighting direction, readable motion vectors, no sudden composition changes

Negative prompt:
low quality, bad anatomy, extra limbs, warped hands, temporal flicker, inconsistent denoise, text artifacts, watermark`}
        </pre>
        <p className="mt-4">
          This format is also useful outside ComfyUI when you want to separate
          creative direction from quality control. It makes revisions easier:
          change the motion block without rewriting the entire positive prompt.
        </p>
      </section>

      <section>
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
          6. Social loop template
        </h2>
        <p className="mt-4">
          Social videos often need a strong first frame and a satisfying final
          frame. The goal is not realism at all costs. The goal is clarity,
          curiosity, and repeatability.
        </p>
        <pre className="mt-4 whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-6 text-slate-700">
{`Create a short [aspect ratio] social loop where [object or character] transforms into [surprising result].
First frame: instantly readable [object or setup].
Middle action: smooth transformation with [style and camera].
Final frame: memorable result that can loop visually back to the first frame.
Mood: [playful / premium / surreal / cozy].
Negative prompt: messy transformation, unreadable first frame, distorted subject, flicker, clutter.`}
        </pre>
        <p className="mt-4">
          Pika and other social-first tools can respond well to this pattern.
          Keep the visual idea bold, but make the motion simple enough to read
          on a phone screen.
        </p>
      </section>

      <section>
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
          How to customize any template
        </h2>
        <p className="mt-4">
          Replace the subject first, then the action, then the camera, then the
          light. Do not add ten style references before the basic visual job is
          clear. If you are prompting a product, preserve material and shape. If
          you are prompting a person, preserve identity and wardrobe. If you are
          prompting a transformation, describe the starting state and ending
          state in concrete terms.
        </p>
        <p className="mt-4">
          Use the{" "}
          <Link
            href="/#generator"
            className="font-semibold text-emerald-700 hover:text-emerald-900"
          >
            VideoPromptLab generator
          </Link>{" "}
          when you want the template assembled automatically. Use the examples
          page when you want inspiration for a specific genre or platform.
        </p>
      </section>

      <section>
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
          FAQ
        </h2>
        <div className="mt-5">
          <FAQ items={faq} />
        </div>
      </section>
    </ArticleLayout>
  );
}
