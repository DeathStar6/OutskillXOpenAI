"use client";

import { WandSparkles } from "lucide-react";

export function StudyInput({
  value,
  onChange,
  onGenerate,
  loading
}: {
  value: string;
  onChange: (value: string) => void;
  onGenerate: () => void;
  loading: boolean;
}) {
  return (
    <section className="glass rounded-lg p-5">
      <label className="block">
        <span className="text-sm font-bold uppercase tracking-[0.16em] text-neon">
          Paste your notes
        </span>
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          rows={12}
          className="focus-ring mt-4 w-full resize-y rounded-md border border-line bg-black/34 px-4 py-3 leading-7 text-white placeholder:text-emerald-50/35"
          placeholder="Paste theoretical study material here..."
        />
      </label>
      <button
        type="button"
        onClick={onGenerate}
        disabled={loading}
        className="focus-ring mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-neon px-5 py-3 font-black text-ink transition hover:bg-mint disabled:cursor-not-allowed disabled:opacity-60 md:w-auto"
      >
        <WandSparkles size={18} />
        {loading ? "Simplifying..." : "Simplify with AI"}
      </button>
    </section>
  );
}
