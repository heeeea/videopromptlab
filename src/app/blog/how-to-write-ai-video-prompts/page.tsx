import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "@/components/article-layout";
import { FAQ } from "@/components/faq";
import { createMetadata } from "@/lib/site";

const faq = [
  {
    question: "What is the most important part of an AI video prompt?",
    answer:
      "The most important part is a clear visual action. A model can style almost anything, but it needs to know what changes on screen from the first frame to the last frame.",
  },
  {
    question: "Should I write prompts as paragraphs or bullet points?",
    answer:
      "Both can work. Paragraphs are good for tools that read natural language, while bullet-style blocks help when you need to control subject, camera, lighting, negatives, and keyframes separately.",
  },
  {
    question: "How many shots should I ask for in one generation?",
    answer:
      "For short AI video clips, one continuous shot or four very simple beats is usually more reliable than a complex multi-scene sequence.",
  },
];

export const metadata: Metadata = createMetadata({
  title: "How to Write AI Video Prompts That Generate Better Clips",
  description:
    "A practical guide to writing AI video prompts with clear action, camera movement, lighting, keyframes, negative prompts, and platform-specific wording.",
  path: "/blog/how-to-write-ai-video-prompts",
});

export default function HowToWriteAiVideoPromptsPage() {
  return (
    <ArticleLayout
      eyebrow="Guide"
      title="How to Write AI Video Prompts That Generate Better Clips"
      description="A practical field guide for turning rough ideas into prompts that modern AI video tools can actually follow."
    >
      <section>
        <p>
          Good AI video prompting is not about sounding poetic. It is about
          reducing ambiguity. A video model has to solve subject identity,
          motion, camera, lighting, composition, style, and timing at once. If
          your prompt only says &quot;make a cinematic video of a robot in a
          city,&quot; the model has too many decisions to invent. If your prompt describes
          what the robot does, how the camera follows, where the light comes
          from, and what the final frame should show, the model has a clearer
          job.
        </p>
        <p className="mt-5">
          The best prompts read like compact production notes. They are not
          overloaded, but they are specific enough to guide the clip. This guide
          gives you a repeatable structure you can use with{" "}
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
          , Pika, Veo, ComfyUI, and general image-to-video workflows.
        </p>
      </section>

      <section>
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
          Start with one visual job
        </h2>
        <p className="mt-4">
          Before you add style words, decide what the clip should visually
          accomplish. A strong video prompt can usually be summarized as one
          subject doing one clear action in one place. That action can be
          subtle: a product rotating as light crosses it, a character opening a
          door, a drone rising above a ridge, or a coffee cup transforming into
          a small city. The action gives the model a timeline. Without it, the
          output often becomes a drifting mood board.
        </p>
        <p className="mt-4">
          A useful test is to ask whether someone could sketch the first frame,
          middle moment, and final frame from your prompt. If not, the prompt is
          probably too vague. Add a visible beginning, an action beat, and a
          resolved ending. You do not need to write a screenplay. You need a
          visual change that can fit into a short generation window.
        </p>
      </section>

      <section>
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
          Use the five-part prompt structure
        </h2>
        <p className="mt-4">
          A reliable AI video prompt usually contains five parts: subject,
          action, camera, lighting, and constraints. The subject is the person,
          object, creature, place, or product that must remain readable. The
          action is what changes. The camera tells the model how the viewer
          moves through the scene. Lighting gives physical direction and mood.
          Constraints prevent common errors such as extra limbs, random text,
          identity drift, flicker, and sudden scene changes.
        </p>
        <h3 className="mt-6 text-2xl font-semibold text-slate-950">
          Subject and action
        </h3>
        <p className="mt-3">
          Write the subject in concrete nouns and the action in active verbs.
          &quot;A brushed steel watch emerges from shadow while droplets roll across
          the glass&quot; is stronger than &quot;a cool watch commercial.&quot; It tells the
          model what to preserve and what to animate.
        </p>
        <h3 className="mt-6 text-2xl font-semibold text-slate-950">
          Camera and lighting
        </h3>
        <p className="mt-3">
          Camera language helps the output feel intentional. Use phrases such
          as slow tracking shot, handheld push-in, macro dolly, locked tripod,
          aerial reveal, or smooth orbit. Lighting should feel motivated by the
          scene: sunrise through glass, soft monitor glow, neon reflection on
          wet pavement, or a single studio strip light across a product.
        </p>
      </section>

      <section>
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
          Adapt the wording to the platform
        </h2>
        <p className="mt-4">
          Different AI video tools reward different prompt habits. Kling AI
          often benefits from detailed physical motion, realistic light behavior,
          environmental texture, and clear camera movement. Runway is usually
          stronger when you mention cinematic continuity, subject consistency,
          motivated lighting, and a clean final frame. LTX Video often works
          best with short, direct action beats and fewer scene changes.
        </p>
        <p className="mt-4">
          ComfyUI workflows are different because the prompt may feed several
          nodes or stages. In that case, separate positive prompt, motion prompt,
          and negative prompt language. A positive prompt can describe subject,
          scene, lens, light, and style. A motion prompt can describe temporal
          consistency and movement direction. A negative prompt can list visual
          defects you want to suppress.
        </p>
      </section>

      <section>
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
          Add shot scripts and keyframes
        </h2>
        <p className="mt-4">
          Shot-by-shot planning is useful even when the model only generates one
          continuous clip. Four beats can make your idea easier to reason about:
          opening frame, first action, visual escalation, final frame. The
          beats should not describe four disconnected locations. They should
          describe the natural progression of the same scene.
        </p>
        <p className="mt-4">
          Keyframe prompts are equally helpful. A first keyframe defines the
          opening composition. A middle keyframe clarifies the action. A final
          keyframe gives the model a target ending. For image-to-video tools,
          the keyframe prompt can become the image generation prompt before you
          animate it. For text-to-video tools, it still helps you refine the
          scene before spending credits.
        </p>
      </section>

      <section>
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
          Use negative prompts as guardrails
        </h2>
        <p className="mt-4">
          Negative prompts are not magic, but they are useful guardrails. Start
          with common video defects: low quality, blurry, warped hands, extra
          fingers, distorted faces, text artifacts, watermark, logo, jitter,
          flicker, melted objects, and inconsistent anatomy. Then add
          platform-specific negatives. For Runway, you may add identity drift or
          wardrobe changes. For Kling, you may add floaty physics or camera
          teleport. For ComfyUI, you may add temporal flicker or inconsistent
          denoise.
        </p>
        <p className="mt-4">
          The key is to keep the positive prompt clear first. A negative prompt
          cannot rescue a confused scene direction. Treat negatives as cleanup,
          not the main steering wheel.
        </p>
      </section>

      <section>
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
          Iterate like a director
        </h2>
        <p className="mt-4">
          When a result fails, change one variable at a time. If the motion is
          messy, simplify the action. If the subject changes, add consistency
          details. If the clip feels flat, improve the light source and camera
          move. If the final frame is weak, specify a cleaner ending. The goal
          is not to write the longest possible prompt. The goal is to make the
          next generation easier for the model to solve.
        </p>
        <p className="mt-4">
          VideoPromptLab follows this same workflow. It starts with your idea,
          adds platform-specific structure, creates shot beats, writes
          keyframes, and gives you a negative prompt. Use the output as a strong
          first draft, then adjust the wording based on what the video model
          actually returns.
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
