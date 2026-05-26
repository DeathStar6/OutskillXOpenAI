"use client";

import { CalendarDays, FileText } from "lucide-react";
import type { StudySession } from "@/lib/types";

export function SessionCard({
  session,
  onOpen
}: {
  session: StudySession;
  onOpen?: () => void;
}) {
  const created = new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(session.created_at));

  return (
    <button
      type="button"
      onClick={onOpen}
      className="focus-ring glass w-full rounded-lg p-5 text-left transition hover:border-neon/60 hover:bg-neon/5"
    >
      <div className="flex items-start gap-3">
        <div className="grid size-10 shrink-0 place-items-center rounded-md bg-neon/14 text-neon">
          <FileText size={20} />
        </div>
        <div className="min-w-0">
          <h3 className="truncate text-lg font-black text-white">{session.title}</h3>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-emerald-50/68">
            {session.input_text}
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-mint">
            <CalendarDays size={14} />
            {created}
          </p>
        </div>
      </div>
    </button>
  );
}
