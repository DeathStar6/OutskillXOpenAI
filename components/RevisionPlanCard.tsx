import { CalendarCheck } from "lucide-react";
import type { RevisionPlan } from "@/lib/types";

export function RevisionPlanCard({ plan }: { plan: RevisionPlan }) {
  const items = [
    ["Today", plan.today],
    ["Tomorrow", plan.tomorrow],
    ["Before exam", plan.before_exam]
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map(([label, value]) => (
        <article key={label} className="rounded-lg border border-line bg-white/[0.03] p-5">
          <div className="flex items-center gap-3 text-neon">
            <CalendarCheck size={20} />
            <h3 className="font-black text-white">{label}</h3>
          </div>
          <p className="mt-4 leading-7 text-emerald-50/72">{value}</p>
        </article>
      ))}
    </div>
  );
}
