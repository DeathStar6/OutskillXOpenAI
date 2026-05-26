export type QuizQuestion = {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
};

export type Flashcard = {
  front: string;
  back: string;
};

export type RevisionPlan = {
  today: string;
  tomorrow: string;
  before_exam: string;
};

export type StudyContent = {
  title: string;
  simple_explanation: string;
  real_life_example: string;
  important_points: string[];
  exam_answer: string;
  why_it_matters: string;
  quiz: QuizQuestion[];
  flashcards: Flashcard[];
  revision_plan: RevisionPlan;
};

export type AiMode = "demo" | "gemini" | "openai" | "huggingface";

export type StudyContentResponse = StudyContent & {
  ai_provider: AiMode;
  requested_ai_mode: AiMode;
  fallback_used: boolean;
  fallback_notice?: string;
};

export type StudySession = {
  id: string;
  user_id: string;
  title: string;
  input_text: string;
  simplified_output: {
    simple_explanation: string;
    real_life_example: string;
    important_points: string[];
    exam_answer: string;
    why_it_matters: string;
  };
  quiz_output: QuizQuestion[];
  flashcards_output: Flashcard[];
  revision_plan: RevisionPlan;
  created_at: string;
};
