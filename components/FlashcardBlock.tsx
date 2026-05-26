"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import type { Flashcard } from "@/lib/types";

export function FlashcardBlock({ cards }: { cards: Flashcard[] }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  if (cards.length === 0) {
    return <p className="text-emerald-50/70">No flashcards generated.</p>;
  }

  const card = cards[index];

  function move(direction: -1 | 1) {
    setIndex((current) => (current + direction + cards.length) % cards.length);
    setFlipped(false);
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => setFlipped((current) => !current)}
        className="focus-ring min-h-64 w-full rounded-lg border border-line bg-neon/8 p-8 text-left transition hover:border-neon/60"
      >
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-neon">
            {flipped ? "Back" : "Front"}
          </p>
          <RotateCcw size={18} className="text-mint" />
        </div>
        <p className="mt-8 text-2xl font-black leading-9 text-white">
          {flipped ? card.back : card.front}
        </p>
      </button>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => move(-1)}
          className="focus-ring inline-flex items-center gap-2 rounded-md border border-line px-4 py-2 font-bold text-mint hover:bg-neon/10"
        >
          <ChevronLeft size={18} />
          Previous
        </button>
        <p className="text-sm font-semibold text-emerald-50/70">
          {index + 1} / {cards.length}
        </p>
        <button
          type="button"
          onClick={() => move(1)}
          className="focus-ring inline-flex items-center gap-2 rounded-md border border-line px-4 py-2 font-bold text-mint hover:bg-neon/10"
        >
          Next
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
