import type { StudyContent } from "@/lib/types";

export function toStoredOutputs(content: StudyContent) {
  return {
    simplified_output: {
      simple_explanation: content.simple_explanation,
      real_life_example: content.real_life_example,
      important_points: content.important_points,
      exam_answer: content.exam_answer,
      why_it_matters: content.why_it_matters
    },
    quiz_output: content.quiz,
    flashcards_output: content.flashcards,
    revision_plan: content.revision_plan
  };
}

export function storedToContent(session: {
  title: string;
  simplified_output: {
    simple_explanation?: string;
    real_life_example?: string;
    important_points?: string[];
    exam_answer?: string;
    why_it_matters?: string;
  };
  quiz_output: StudyContent["quiz"];
  flashcards_output: StudyContent["flashcards"];
  revision_plan: StudyContent["revision_plan"];
}): StudyContent {
  return {
    title: session.title,
    simple_explanation: session.simplified_output?.simple_explanation ?? "",
    real_life_example: session.simplified_output?.real_life_example ?? "",
    important_points: session.simplified_output?.important_points ?? [],
    exam_answer: session.simplified_output?.exam_answer ?? "",
    why_it_matters: session.simplified_output?.why_it_matters ?? "",
    quiz: session.quiz_output ?? [],
    flashcards: session.flashcards_output ?? [],
    revision_plan: session.revision_plan ?? {
      today: "",
      tomorrow: "",
      before_exam: ""
    }
  };
}
