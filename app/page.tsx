import Link from "next/link";
import { ArrowRight, BrainCircuit, CheckCircle2, Layers, Sparkles } from "lucide-react";
import { FeatureCard } from "@/components/FeatureCard";
import { Navbar } from "@/components/Navbar";

const features = [
  {
    icon: BrainCircuit,
    title: "Simple explanations",
    description: "Break dense notes into language students can actually revise."
  },
  {
    icon: Layers,
    title: "Exam-ready output",
    description: "Generate answers, key points, quizzes, flashcards, and revision plans."
  },
  {
    icon: CheckCircle2,
    title: "Active recall",
    description: "Practice MCQs and flip flashcards in the same study loop."
  }
];

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Navbar />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-10 md:grid-cols-[1.05fr_0.95fr] md:px-8 md:pb-24 md:pt-20">
        <div className="flex flex-col justify-center">
          <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-line bg-neon/10 px-4 py-2 text-sm text-mint">
            <Sparkles size={16} />
            AI Builders Hackathon MVP
          </div>
          <h1 className="max-w-4xl text-5xl font-black tracking-normal text-white md:text-7xl">
            Turn boring theory into practical learning
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-emerald-50/78">
            LearnLoop AI converts university notes into simple explanations,
            examples, quizzes, flashcards, and revision plans.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/auth"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-neon px-6 py-3 font-bold text-ink shadow-glow transition hover:bg-mint"
            >
              Start Learning
              <ArrowRight size={18} />
            </Link>
            <Link
              href="#how-it-works"
              className="focus-ring inline-flex items-center justify-center rounded-md border border-line px-6 py-3 font-semibold text-mint transition hover:bg-neon/10"
            >
              See flow
            </Link>
          </div>
        </div>

        <div className="glass relative min-h-[440px] rounded-lg p-5">
          <div className="absolute right-6 top-6 rounded-full bg-neon px-3 py-1 text-xs font-black uppercase tracking-[0.2em] text-ink">
            Live loop
          </div>
          <div className="mt-12 rounded-lg border border-line bg-black/24 p-5">
            <p className="text-sm font-semibold text-mint">Input theory</p>
            <p className="mt-3 text-emerald-50/70">
              Database normalization reduces redundancy and improves data
              integrity through relational decomposition...
            </p>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {["Explain it simply", "Give a real example", "Create MCQs", "Plan revision"].map(
              (item) => (
                <div key={item} className="rounded-lg border border-line bg-neon/8 p-4">
                  <p className="text-sm font-bold text-white">{item}</p>
                  <div className="mt-3 h-2 rounded-full bg-neon/70" />
                  <div className="mt-2 h-2 w-2/3 rounded-full bg-mint/30" />
                </div>
              )
            )}
          </div>
          <div className="mt-4 rounded-lg border border-line bg-black/30 p-5">
            <p className="text-sm font-semibold text-mint">Output</p>
            <p className="mt-3 text-xl font-bold text-white">
              Think of normalization like organizing a messy hostel room into
              labeled shelves.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-black/18">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-14 md:grid-cols-3 md:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-neon">Problem</p>
            <h2 className="mt-3 text-3xl font-black text-white">Theory loses attention fast.</h2>
            <p className="mt-4 text-emerald-50/70">
              Students often receive notes that explain concepts formally but
              do not connect them to real situations or exam practice.
            </p>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-neon">Solution</p>
            <h2 className="mt-3 text-3xl font-black text-white">One practical study loop.</h2>
            <p className="mt-4 text-emerald-50/70">
              Paste notes once and get a complete learning kit: explanation,
              example, answer, quiz, flashcards, and revision plan.
            </p>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-neon">Demo</p>
            <h2 className="mt-3 text-3xl font-black text-white">Built for fast shipping.</h2>
            <p className="mt-4 text-emerald-50/70">
              A narrow MVP that shows auth, AI generation, saved sessions, quiz
              scoring, and flashcard interaction.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-7xl px-5 pb-20 md:px-8">
        <div className="glass rounded-lg p-6 md:p-8">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-neon">
            How it Works
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {["Sign up", "Paste notes", "Generate learning kit", "Revise and save"].map(
              (step, index) => (
                <div key={step} className="rounded-lg border border-line bg-white/[0.03] p-5">
                  <p className="text-3xl font-black text-neon">0{index + 1}</p>
                  <p className="mt-4 font-bold text-white">{step}</p>
                </div>
              )
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
