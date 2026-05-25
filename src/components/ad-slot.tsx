export function AdSlot({ label = "Sponsored placement" }: { label?: string }) {
  return (
    <aside className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-500">
      {/* Future ad placement: replace this reserved area with AdSense, Carbon, or direct sponsorship code. */}
      <p className="font-medium text-slate-700">{label}</p>
      <p className="mt-1">
        Space reserved for a carefully reviewed sponsor message that fits the
        creator workflow.
      </p>
    </aside>
  );
}
