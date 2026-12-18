import type { OptionLabel } from "@/lib/quiz-types";

export const OPTION_LABELS: OptionLabel[] = ["A", "B", "C", "D"];

export type ValidatableOption = {
  id: string;
  label: OptionLabel;
  text: string;
};

export type ValidatableQuestion = {
  id: string;
  text: string;
  options: ValidatableOption[];
};

export function validateMultipleChoiceQuestions(
  questions: ValidatableQuestion[],
): void {
  const questionIds = new Set<string>();

  for (const question of questions) {
    if (!question.id.trim()) {
      throw new Error("Every question needs a unique id.");
    }
    if (questionIds.has(question.id)) {
      throw new Error(`Duplicate question id: ${question.id}`);
    }
    questionIds.add(question.id);

    if (!question.text.trim()) {
      throw new Error(`Question ${question.id} is missing text.`);
    }

    if (question.options.length !== 4) {
      throw new Error(
        `Question ${question.id} must have exactly 4 options. Found ${question.options.length}.`,
      );
    }

    const optionIds = new Set<string>();
    const labels = new Set<string>();

    for (const option of question.options) {
      if (!option.id.trim()) {
        throw new Error(`Question ${question.id} has an option without an id.`);
      }
      if (optionIds.has(option.id)) {
        throw new Error(
          `Question ${question.id} has a duplicate option id: ${option.id}`,
        );
      }
      optionIds.add(option.id);

      if (!OPTION_LABELS.includes(option.label)) {
        throw new Error(
          `Question ${question.id} has an invalid option label: ${option.label}`,
        );
      }
      if (labels.has(option.label)) {
        throw new Error(
          `Question ${question.id} repeats option label ${option.label}.`,
        );
      }
      labels.add(option.label);

      if (!option.text.trim()) {
        throw new Error(
          `Question ${question.id} option ${option.label} is missing text.`,
        );
      }
    }

    for (const required of OPTION_LABELS) {
      if (!labels.has(required)) {
        throw new Error(
          `Question ${question.id} is missing option label ${required}.`,
        );
      }
    }
  }
}
