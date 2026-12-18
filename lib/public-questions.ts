import "server-only";
import {
  OPTIONAL_SHORT_QUESTION,
  QUESTIONS,
  type SecretQuestion,
} from "@/lib/questions";
import type { PublicQuestion } from "@/lib/quiz-types";

export function toPublicQuestion(question: SecretQuestion): PublicQuestion {
  return {
    id: question.id,
    kind: "multiple-choice",
    text: question.text,
    options: question.options.map((option) => ({
      id: option.id,
      label: option.label,
      text: option.text,
    })),
  };
}

export function getPublicQuestions(): PublicQuestion[] {
  return [
    ...QUESTIONS.map(toPublicQuestion),
    {
      id: OPTIONAL_SHORT_QUESTION.id,
      kind: "short-answer",
      text: OPTIONAL_SHORT_QUESTION.text,
      optional: true,
    },
  ];
}
