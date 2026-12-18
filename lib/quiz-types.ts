export type OptionLabel = "A" | "B" | "C" | "D";

export type PublicOption = {
  id: string;
  label: OptionLabel;
  text: string;
};

export type PublicMultipleChoiceQuestion = {
  id: string;
  kind: "multiple-choice";
  text: string;
  options: PublicOption[];
};

export type PublicShortAnswerQuestion = {
  id: string;
  kind: "short-answer";
  text: string;
  optional: true;
};

export type PublicQuestion =
  | PublicMultipleChoiceQuestion
  | PublicShortAnswerQuestion;

export type AnswerSubmission = {
  questionId: string;
  optionId: string;
};

export type ProfileDetails = {
  nickname: string;
};

export type QuizResult = {
  score: number;
  title: string;
  message: string;
  supportingLine: string;
  triggerReveal: boolean;
};

export type PartyPlayerResult = {
  nickname: string;
  score: number;
  title: string;
  message: string;
};
