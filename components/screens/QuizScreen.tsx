"use client";

import type {
  PublicMultipleChoiceQuestion,
  PublicQuestion,
  PublicShortAnswerQuestion,
} from "@/lib/quiz-types";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";

type QuizScreenProps = {
  questions: PublicQuestion[];
  index: number;
  selectedByQuestion: Record<string, string>;
  shortAnswer: string;
  onSelect: (questionId: string, optionId: string) => void;
  onShortAnswer: (value: string) => void;
  onBack: () => void;
  onNext: () => void;
};

export function QuizScreen({
  questions,
  index,
  selectedByQuestion,
  shortAnswer,
  onSelect,
  onShortAnswer,
  onBack,
  onNext,
}: QuizScreenProps) {
  const question = questions[index];
  const isLast = index === questions.length - 1;
  const selected = selectedByQuestion[question.id];
  const canContinue =
    question.kind === "short-answer" || Boolean(selected);

  return (
    <section className="screen-enter mx-auto w-full max-w-2xl">
      <div className="surface-card rounded-[2rem] px-5 py-7 sm:px-8">
        <ProgressBar current={index + 1} total={questions.length} />
        <h2 className="mt-6 font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
          {question.text}
        </h2>
        {question.kind === "multiple-choice" ? (
          <MultipleChoice
            question={question}
            selected={selected}
            onSelect={onSelect}
          />
        ) : (
          <ShortAnswer
            question={question}
            value={shortAnswer}
            onChange={onShortAnswer}
          />
        )}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
          <Button variant="secondary" onClick={onBack} className="sm:min-w-32">
            BACK
          </Button>
          <Button onClick={onNext} disabled={!canContinue} className="sm:min-w-44">
            {isLast ? "FINISH QUIZ" : "NEXT"}
          </Button>
        </div>
      </div>
    </section>
  );
}

function MultipleChoice({
  question,
  selected,
  onSelect,
}: {
  question: PublicMultipleChoiceQuestion;
  selected?: string;
  onSelect: (questionId: string, optionId: string) => void;
}) {
  return (
    <div className="mt-6 grid gap-3" role="radiogroup" aria-label={question.text}>
      {question.options.map((option) => {
        const isActive = selected === option.id;
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => onSelect(question.id, option.id)}
            className={`flex min-h-16 items-center gap-4 rounded-2xl border px-4 py-3 text-left transition ${
              isActive
                ? "border-pink bg-pink/15 shadow-[0_0_0_1px_rgba(255,79,163,0.35)]"
                : "border-white/12 bg-white/5 hover:border-white/25 hover:bg-white/8"
            }`}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 font-display text-lg font-bold text-pink">
              {option.label}
            </span>
            <span className="text-base text-white">{option.text}</span>
          </button>
        );
      })}
    </div>
  );
}

function ShortAnswer({
  question,
  value,
  onChange,
}: {
  question: PublicShortAnswerQuestion;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="mt-6 block text-left" htmlFor={question.id}>
      <span className="sr-only">{question.text}</span>
      <textarea
        id={question.id}
        value={value}
        rows={3}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Skip this if you want. The score will not care."
        className="w-full rounded-2xl border border-white/15 bg-white/8 px-4 py-3 text-white placeholder:text-muted/70"
      />
      <span className="mt-2 block text-sm text-muted">
        Optional. Skip it and the meter will still finish.
      </span>
    </label>
  );
}
