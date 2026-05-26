import { NextResponse } from "next/server";
import type { AiMode, StudyContent, StudyContentResponse } from "@/lib/types";

const REQUIRED_QUIZ_COUNT = 5;
const MAX_INPUT_LENGTH = 15000;
const FALLBACK_NOTICE = "Demo fallback used because live AI was unavailable.";

export async function POST(request: Request) {
  let body: { input_text?: string } | null;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please send valid JSON." }, { status: 400 });
  }

  const inputText =
    body && typeof body.input_text === "string" ? body.input_text.trim() : "";

  if (!inputText) {
    return NextResponse.json(
      { error: "Paste some study material before generating." },
      { status: 400 }
    );
  }

  if (inputText.length > MAX_INPUT_LENGTH) {
    return NextResponse.json(
      { error: "Please keep notes under 15,000 characters for this demo." },
      { status: 400 }
    );
  }

  const result = await generateStudyContent(inputText);

  return NextResponse.json({
    ...result.content,
    ai_provider: result.provider,
    requested_ai_mode: result.requestedMode,
    fallback_used: result.fallbackUsed,
    fallback_notice: result.fallbackUsed ? FALLBACK_NOTICE : undefined
  } satisfies StudyContentResponse);
}

async function generateStudyContent(inputText: string): Promise<{
  content: StudyContent;
  provider: AiMode;
  requestedMode: AiMode;
  fallbackUsed: boolean;
}> {
  const mode = getAiMode();

  if (mode === "demo") {
    return {
      content: createMockContent(inputText),
      provider: "demo",
      requestedMode: mode,
      fallbackUsed: false
    };
  }

  try {
    const content =
      mode === "gemini"
        ? await generateWithGemini(inputText)
        : mode === "openai"
          ? await generateWithOpenAI(inputText)
          : await generateWithHuggingFace(inputText);

    return {
      content,
      provider: mode,
      requestedMode: mode,
      fallbackUsed: false
    };
  } catch {
    return {
      content: createMockContent(inputText),
      provider: "demo",
      requestedMode: mode,
      fallbackUsed: true
    };
  }
}

function getAiMode(): AiMode {
  const mode = process.env.AI_MODE?.toLowerCase();

  if (mode === "gemini" || mode === "openai" || mode === "huggingface") {
    return mode;
  }

  return "demo";
}

async function generateWithGemini(inputText: string): Promise<StudyContent> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Missing GEMINI_API_KEY");
  }

  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: buildPrompt(inputText) }]
          }
        ],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.4
        }
      })
    }
  );

  if (!response.ok) {
    throw new Error("Gemini request failed");
  }

  const payload = (await response.json()) as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
    }>;
  };
  const rawContent = payload.candidates?.[0]?.content?.parts
    ?.map((part) => part.text ?? "")
    .join("");
  const parsed = parseStudyContent(rawContent);

  if (!parsed) {
    throw new Error("Gemini returned invalid JSON");
  }

  return parsed;
}

async function generateWithOpenAI(inputText: string): Promise<StudyContent> {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("Missing OPENAI_API_KEY");
  }

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "You create concise university study material. Return only strict JSON. Make exactly 5 MCQ quiz questions. Each answer must exactly match one option string."
        },
        {
          role: "user",
          content: buildPrompt(inputText)
        }
      ],
      temperature: 0.4
    })
  });

  if (!response.ok) {
    throw new Error("OpenAI request failed");
  }

  const payload = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const parsed = parseStudyContent(payload.choices?.[0]?.message?.content);

  if (!parsed) {
    throw new Error("OpenAI returned invalid JSON");
  }

  return parsed;
}

async function generateWithHuggingFace(_inputText: string): Promise<StudyContent> {
  if (!process.env.HUGGINGFACE_API_KEY) {
    throw new Error("Missing HUGGINGFACE_API_KEY");
  }

  throw new Error("Hugging Face provider placeholder has no model configured yet");
}

function buildPrompt(inputText: string) {
  return `Convert these university notes into practical study material.
Return only valid JSON with this exact shape:
{
  "title": "Topic title",
  "simple_explanation": "Easy explanation",
  "real_life_example": "Practical example",
  "important_points": ["point 1", "point 2", "point 3"],
  "exam_answer": "Exam style answer",
  "why_it_matters": "Why this topic matters in real life",
  "quiz": [
    {
      "question": "Question?",
      "options": ["A", "B", "C", "D"],
      "answer": "A",
      "explanation": "Why this is correct"
    }
  ],
  "flashcards": [
    {
      "front": "Question",
      "back": "Answer"
    }
  ],
  "revision_plan": {
    "today": "What to revise today",
    "tomorrow": "What to revise tomorrow",
    "before_exam": "Final revision advice"
  }
}

Rules:
- Make exactly 5 quiz questions.
- Make 4 options per quiz question.
- Make each answer exactly match one option.
- Keep the language simple enough for a university student who finds theory boring.
- Add practical examples and exam-focused phrasing.

Notes:
${inputText}`;
}

function parseStudyContent(rawContent: unknown): StudyContent | null {
  if (typeof rawContent !== "string") {
    return null;
  }

  const candidates = [rawContent, extractJsonObject(rawContent)].filter(Boolean) as string[];

  for (const candidate of candidates) {
    try {
      const parsed = JSON.parse(candidate) as StudyContent;
      return normalizeStudyContent(parsed);
    } catch {
      continue;
    }
  }

  return null;
}

function extractJsonObject(value: string) {
  const start = value.indexOf("{");
  const end = value.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) {
    return "";
  }
  return value.slice(start, end + 1);
}

function normalizeStudyContent(content: StudyContent): StudyContent | null {
  if (
    !content.title ||
    !content.simple_explanation ||
    !content.real_life_example ||
    !content.exam_answer ||
    !Array.isArray(content.important_points) ||
    !Array.isArray(content.quiz) ||
    !Array.isArray(content.flashcards) ||
    !content.revision_plan
  ) {
    return null;
  }

  const quiz = content.quiz
    .map((question) => {
      const options = Array.isArray(question.options)
        ? question.options.map(String).filter(Boolean).slice(0, 4)
        : [];
      const answer = String(question.answer ?? "");

      return {
        question: String(question.question ?? ""),
        options,
        answer: options.includes(answer) ? answer : options[0] ?? "",
        explanation: String(question.explanation ?? "")
      };
    })
    .filter(
      (question) =>
        question.question &&
        question.options.length === 4 &&
        question.answer &&
        question.explanation
    )
    .slice(0, REQUIRED_QUIZ_COUNT);

  if (quiz.length !== REQUIRED_QUIZ_COUNT) {
    return null;
  }

  const flashcards = content.flashcards
    .map((card) => ({
      front: String(card.front ?? ""),
      back: String(card.back ?? "")
    }))
    .filter((card) => card.front && card.back)
    .slice(0, 8);

  if (flashcards.length === 0) {
    return null;
  }

  return {
    ...content,
    title: String(content.title).slice(0, 90),
    simple_explanation: String(content.simple_explanation),
    real_life_example: String(content.real_life_example),
    important_points: content.important_points.map(String).filter(Boolean).slice(0, 6),
    exam_answer: String(content.exam_answer),
    why_it_matters: String(content.why_it_matters),
    quiz,
    flashcards,
    revision_plan: {
      today: String(content.revision_plan.today ?? ""),
      tomorrow: String(content.revision_plan.tomorrow ?? ""),
      before_exam: String(content.revision_plan.before_exam ?? "")
    }
  };
}

function createMockContent(inputText: string): StudyContent {
  const title = inferTopicTitle(inputText);
  const everydayExample = title.toLowerCase().includes("database")
    ? "Think of a university library system. Student details, book details, and issue records are stored separately so the same information is not repeated everywhere."
    : `Imagine explaining ${title} to a friend using a campus club project. Instead of memorizing definitions, you connect the idea to decisions, roles, and outcomes students see in real life.`;

  return {
    title,
    simple_explanation:
      `${title} is the main idea in these notes. In simple terms, it explains how a concept works, why it is used, and how it can solve a practical problem instead of staying as theory.`,
    real_life_example: everydayExample,
    important_points: [
      `Start by defining ${title} in one clear sentence.`,
      "Explain the purpose before memorizing smaller details.",
      "Connect each sub-point to a practical classroom, project, or workplace example.",
      "For exams, write the definition, key features, example, and conclusion in order."
    ],
    exam_answer:
      `${title} refers to an important concept that helps students understand and apply the given topic in a structured way. It is useful because it organizes the main idea, supporting points, and practical relevance. In an exam answer, first define the topic, then explain its purpose, list the major points, and support the answer with a real-life example. This shows both theoretical understanding and practical application.`,
    why_it_matters:
      `${title} matters because practical understanding helps students remember the concept longer, answer exam questions better, and use the idea in projects, internships, and interviews.`,
    quiz: [
      {
        question: `What is the best first step when studying ${title}?`,
        options: ["Memorize every line", "Understand the core idea", "Skip examples", "Only read headings"],
        answer: "Understand the core idea",
        explanation: "The core idea makes the details easier to remember and apply."
      },
      {
        question: "Why should theory be connected to real-life examples?",
        options: ["It makes learning practical", "It removes the need to study", "It makes answers shorter", "It avoids exams"],
        answer: "It makes learning practical",
        explanation: "Examples help students understand how a concept works outside the textbook."
      },
      {
        question: "Which answer structure is strongest for exams?",
        options: ["Definition, points, example, conclusion", "Only definition", "Only bullet points", "Only diagram"],
        answer: "Definition, points, example, conclusion",
        explanation: "This structure proves both knowledge and application."
      },
      {
        question: "What does active recall help you do?",
        options: ["Test memory without looking", "Decorate notes", "Avoid revision", "Copy paragraphs"],
        answer: "Test memory without looking",
        explanation: "Active recall strengthens memory by forcing you to retrieve the answer."
      },
      {
        question: "What should you do before the exam?",
        options: ["Review key points and weak areas", "Read randomly", "Ignore mistakes", "Start from scratch"],
        answer: "Review key points and weak areas",
        explanation: "Focused revision improves confidence and avoids wasting time."
      }
    ],
    flashcards: [
      { front: `What is ${title}?`, back: `${title} is the core concept from the notes, explained in a simple and practical way.` },
      { front: "How should I write it in an exam?", back: "Use definition, purpose, key points, example, and conclusion." },
      { front: "Why does this topic matter?", back: "It helps connect theory to real projects, interviews, and problem solving." },
      { front: "Best revision method?", back: "Read once, close the notes, recall key points, then fix weak areas." }
    ],
    revision_plan: {
      today: `Read the simple explanation of ${title}, then write the definition in your own words.`,
      tomorrow: "Attempt the quiz, flip each flashcard twice, and rewrite one exam-style answer.",
      before_exam: "Revise the important points, redo wrong quiz answers, and memorize one practical example."
    }
  };
}

function inferTopicTitle(inputText: string) {
  const firstThought = inputText
    .split(/[\n.?!]/)[0]
    .replace(/[^\w\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const words = firstThought.split(" ").filter((word) => word.length > 2).slice(0, 6);
  const title = words.length ? words.join(" ") : "Study Topic";

  return title.replace(/\b\w/g, (letter) => letter.toUpperCase()).slice(0, 90);
}
