"use client";

import type { QuizResult } from "@/lib/quiz-types";
import { Button } from "@/components/ui/Button";
import { Confetti } from "@/components/effects/Confetti";

type DramaticRevealProps = { result: QuizResult; onContinue: () => void };

export function DramaticReveal({ result, onContinue }: DramaticRevealProps) {
  return (
    <section className="reveal-screen relative mx-[-1.25rem] flex min-h-[80dvh] items-center justify-center overflow-hidden rounded-[2rem] px-5 py-16 text-center sm:mx-0">
      <Confetti burst />
      <div className="relative z-10 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.4em] text-pink">Officially unofficial reading</p>
        <h2 className="reveal-title mt-6 font-display text-5xl font-extrabold leading-[0.95] text-white sm:text-7xl">THE METER HAS SPOKEN</h2>
        <p className="mx-auto mt-6 max-w-md text-lg text-muted">
          {result.score > 95
            ? "The meter has requested a dramatic pause and possibly a tiny fan."
            : "Your completely meaningless verdict is ready. Please remain calm-ish."}
        </p>
        <div className="mt-10 flex justify-center"><Button onClick={onContinue}>REVEAL MY RESULT</Button></div>
      </div>
    </section>
  );
}
