"use client";

import { useState } from "react";
import { BookOpen, ClipboardList, Lightbulb, MessagesSquare, RefreshCw, StickyNote } from "lucide-react";
import { FlashcardBlock } from "@/components/FlashcardBlock";
import { QuizBlock } from "@/components/QuizBlock";
import { RevisionPlanCard } from "@/components/RevisionPlanCard";
import type { StudyContent } from "@/lib/types";

const tabs = [
  { id: "simple", label: "Simple Explanation", icon: Lightbulb },
  { id: "example", label: "Real-life Example", icon: MessagesSquare },
  { id: "exam", label: "Exam Answer", icon: BookOpen },
  { id: "quiz", label: "Quiz", icon: ClipboardList },
  { id: "flashcards", label: "Flashcards", icon: StickyNote },
  { id: "revision", label: "Revision Plan", icon: RefreshCw }
] as const;

type TabId = (typeof tabs)[number]["id"];

export function ResultTabs({ content }: { content: StudyContent }) {
  const [active, setActive] = useState<TabId>("simple");

  return (
    <section className="glass rounded-lg p-5">
      <div className="mb-5">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-neon">Generated kit</p>
        <h2 className="mt-2 text-2xl font-black text-white">{content.title}</h2>
      </div>
      <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              className={`focus-ring inline-flex shrink-0 items-center gap-2 rounded-md px-4 py-2 text-sm font-bold transition ${
                active === tab.id
                  ? "bg-neon text-ink"
                  : "border border-line text-mint hover:bg-neon/10"
              }`}
            >
              <Icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {active === "simple" ? (
        <div className="space-y-5">
          <p className="text-lg leading-8 text-emerald-50/82">{content.simple_explanation}</p>
          <div>
            <h3 className="font-black text-white">Important points</h3>
            <ul className="mt-3 space-y-2">
              {content.important_points.map((point) => (
                <li key={point} className="rounded-md border border-line bg-white/[0.03] px-4 py-3 text-emerald-50/76">
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <p className="rounded-lg border border-neon/20 bg-neon/8 p-4 leading-7 text-mint">
            <span className="font-bold text-neon">Why it matters:</span> {content.why_it_matters}
          </p>
        </div>
      ) : null}

      {active === "example" ? (
        <p className="text-lg leading-8 text-emerald-50/82">{content.real_life_example}</p>
      ) : null}

      {active === "exam" ? (
        <p className="whitespace-pre-line text-lg leading-8 text-emerald-50/82">{content.exam_answer}</p>
      ) : null}

      {active === "quiz" ? <QuizBlock questions={content.quiz} /> : null}
      {active === "flashcards" ? <FlashcardBlock cards={content.flashcards} /> : null}
      {active === "revision" ? <RevisionPlanCard plan={content.revision_plan} /> : null}
    </section>
  );
}
