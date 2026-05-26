"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import type { QuizQuestion } from "@/lib/types";

export function QuizBlock({ questions }: { questions: QuizQuestion[] }) {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [attemptError, setAttemptError] = useState("");

  const visibleQuestions = useMemo(() => questions.slice(0, 5), [questions]);
  const answeredCount = visibleQuestions.filter((_, index) => answers[index]).length;
  const allAnswered = answeredCount === visibleQuestions.length;
  const score = visibleQuestions.reduce(
    (total, question, index) => total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
    setAttemptError("");
  }, [questions]);

  if (questions.length === 0) {
    return <p className="text-emerald-50/70">No quiz questions generated.</p>;
  }

  function submitQuiz() {
    if (!allAnswered) {
      setAttemptError(`Answer all ${visibleQuestions.length} questions before submitting.`);
      return;
    }

    setAttemptError("");
    setSubmitted(true);
  }

  return (
    <div className="space-y-5">
      {visibleQuestions.map((question, index) => (
        <article key={`${question.question}-${index}`} className="rounded-lg border border-line bg-white/[0.03] p-5">
          <h3 className="font-black text-white">
            {index + 1}. {question.question}
          </h3>
          <div className="mt-4 grid gap-3">
            {question.options.map((option, optionIndex) => {
              const selected = answers[index] === option;
              const correct = submitted && question.answer === option;
              const wrong = submitted && selected && question.answer !== option;
              return (
                <button
                  key={`${option}-${optionIndex}`}
                  type="button"
                  disabled={submitted}
                  onClick={() => {
                    setAttemptError("");
                    setAnswers((current) => ({ ...current, [index]: option }));
                  }}
                  className={`focus-ring rounded-md border px-4 py-3 text-left transition ${
                    correct
                      ? "border-neon bg-neon/16 text-mint"
                      : wrong
                        ? "border-red-400/70 bg-red-500/10 text-red-100"
                        : selected
                          ? "border-mint bg-mint/10 text-white"
                          : "border-line bg-black/20 text-emerald-50/76 hover:bg-neon/10"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
          {submitted ? (
            <p className="mt-4 leading-7 text-emerald-50/76">
              <span className="font-bold text-neon">Explanation:</span> {question.explanation}
            </p>
          ) : null}
        </article>
      ))}

      {!submitted ? (
        <div>
          <p className="mb-3 text-sm font-semibold text-emerald-50/70">
            Answered {answeredCount} of {visibleQuestions.length}
          </p>
          {attemptError ? (
            <p className="mb-3 rounded-md border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-100">
              {attemptError}
            </p>
          ) : null}
          <button
            type="button"
            onClick={submitQuiz}
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-neon px-5 py-3 font-black text-ink transition hover:bg-mint"
          >
            <CheckCircle2 size={18} />
            Submit quiz
          </button>
        </div>
      ) : (
        <div className="rounded-lg border border-neon/30 bg-neon/10 p-5 text-xl font-black text-white">
          Score: {score} out of {visibleQuestions.length}
        </div>
      )}
    </div>
  );
}
