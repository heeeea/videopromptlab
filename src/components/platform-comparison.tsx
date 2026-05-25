const comparisonRows = [
  {
    platform: "Kling AI",
    bestFor: "Realistic motion, camera paths, and environment detail",
    promptFocus: "Subject action, physical movement, light, reflections",
  },
  {
    platform: "Runway",
    bestFor: "Cinematic clips with consistency and polished framing",
    promptFocus: "Continuity, subject consistency, motivated lighting",
  },
  {
    platform: "LTX Video",
    bestFor: "Short direct action clips with clean structure",
    promptFocus: "One subject, one action, one location, no jumps",
  },
  {
    platform: "Pika",
    bestFor: "Playful social concepts and transformation ideas",
    promptFocus: "Strong first frame, readable transformation, final loop",
  },
  {
    platform: "Veo",
    bestFor: "Natural language direction and filmic story beats",
    promptFocus: "Pacing, continuity, plausible scene behavior",
  },
  {
    platform: "ComfyUI",
    bestFor: "Workflow-controlled image and video generation",
    promptFocus: "Positive prompt, motion prompt, negative prompt",
  },
];

export function PlatformComparison() {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-[0.8fr_1.1fr_1.1fr] md:divide-x md:divide-y-0">
        <div className="bg-slate-950 p-4 text-sm font-semibold text-white">
          Platform
        </div>
        <div className="bg-slate-950 p-4 text-sm font-semibold text-white">
          Best for
        </div>
        <div className="bg-slate-950 p-4 text-sm font-semibold text-white">
          Prompt focus
        </div>
      </div>
      {comparisonRows.map((row) => (
        <div
          key={row.platform}
          className="grid grid-cols-1 divide-y divide-slate-200 border-t border-slate-200 md:grid-cols-[0.8fr_1.1fr_1.1fr] md:divide-x md:divide-y-0"
        >
          <div className="p-4 font-semibold text-slate-950">{row.platform}</div>
          <div className="p-4 leading-7 text-slate-600">{row.bestFor}</div>
          <div className="p-4 leading-7 text-slate-600">{row.promptFocus}</div>
        </div>
      ))}
    </div>
  );
}
