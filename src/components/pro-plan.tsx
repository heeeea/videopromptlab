import { Sparkles } from "lucide-react";

export function ProPlan() {
  return (
    <section className="rounded-lg border border-emerald-200 bg-emerald-50 p-6">
      <div className="flex items-start gap-3">
        <div className="rounded-md bg-emerald-600 p-2 text-white">
          <Sparkles aria-hidden="true" size={18} />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
            Creator workflow upgrades
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">
            Unlock advanced prompt packs, batch generation, and export options.
          </h2>
          <p className="mt-3 leading-7 text-slate-700">
            The free generator is designed for fast prompt drafting. Advanced
            packs, saved projects, platform presets, CSV export, brand voice,
            prompt history, and team workspaces are natural upgrade paths once
            real usage data shows which workflows matter most.
          </p>
        </div>
      </div>
    </section>
  );
}
