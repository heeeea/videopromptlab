import type { FaqItem } from "@/lib/content";

export function FAQ({ items }: { items: FaqItem[] }) {
  return (
    <div className="grid gap-3">
      {items.map((item) => (
        <details
          key={item.question}
          className="group rounded-lg border border-slate-200 bg-white p-5 shadow-sm open:border-emerald-300"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-semibold text-slate-950">
            {item.question}
            <span className="text-lg text-emerald-600 transition group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3 leading-7 text-slate-600">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
