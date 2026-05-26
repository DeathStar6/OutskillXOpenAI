# LearnLoop AI

LearnLoop AI is a 7-day AI Builders Hackathon MVP that turns university notes
into simple explanations, practical examples, exam answers, quizzes,
flashcards, and revision plans.

## Recommended Hackathon Demo Setup

Use demo AI mode first. It never calls an external API, never needs a paid key,
and always returns a polished study kit for your presentation.

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
AI_MODE=demo
GEMINI_API_KEY=
OPENAI_API_KEY=
HUGGINGFACE_API_KEY=
```

## Optional Real AI Setup

For live AI, Gemini is the recommended low-friction option:

```bash
AI_MODE=gemini
GEMINI_API_KEY=your_gemini_key
```

OpenAI is also supported, but only when a private server-side key exists:

```bash
AI_MODE=openai
OPENAI_API_KEY=your_openai_key
```

Hugging Face mode is present as an optional placeholder:

```bash
AI_MODE=huggingface
HUGGINGFACE_API_KEY=your_huggingface_key
```

Free API keys can hit quota, rate-limit, or model availability issues during a
demo. If Gemini, OpenAI, or Hugging Face fails for any reason, the API
automatically returns demo JSON instead of crashing. The UI shows a small
non-blocking notice: “Demo fallback used because live AI was unavailable.”

Private AI keys must not use `NEXT_PUBLIC_`.

## Supabase Setup

Run the SQL in `supabase/study_sessions.sql` inside the Supabase SQL editor.
It creates the `study_sessions` table, enables Row Level Security, grants
authenticated access, and adds owner-only policies for select, insert, update,
and delete.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Vercel Deployment

1. Create a Vercel project from this repository.
2. Add the same environment variables in Vercel Project Settings.
3. Run the Supabase SQL in your Supabase project.
4. Deploy.

## Hackathon Story

Codex helped scaffold the MVP, design the dark neon UI, wire Supabase Auth and
database saving, build the multi-provider AI route with demo fallback, and
create quiz and flashcard interactions quickly enough for a demo-ready sprint.
