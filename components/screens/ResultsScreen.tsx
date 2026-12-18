"use client";

import { useState } from "react";
import { brand } from "@/lib/brand";
import { buildShareText, shareResult } from "@/lib/share";
import type { QuizResult } from "@/lib/quiz-types";
import { Button } from "@/components/ui/Button";
import { Confetti } from "@/components/effects/Confetti";

type ResultsScreenProps = {
  nickname: string;
  result: QuizResult;
  submitting: boolean;
  error: string | null;
  onRetry: () => void;
  onPlayAgain: () => void;
  onTestFriend: () => void;
  partyMode: boolean;
  shortAnswer: string;
  playerCount: number;
  onNextPlayer: () => void;
  onFinishParty: () => void;
};

export function ResultsScreen({ nickname, result, submitting, error, onRetry, onPlayAgain, onTestFriend, partyMode, shortAnswer, playerCount, onNextPlayer, onFinishParty }: ResultsScreenProps) {
  const [shareNote, setShareNote] = useState("");
  const [reaction, setReaction] = useState("");

  async function handleShare() {
    try {
      const outcome = await shareResult(buildShareText(nickname, result, window.location.origin));
      setShareNote(outcome === "copied" ? "Copied to clipboard." : "Share sheet opened.");
    } catch {
      setShareNote("Sharing was cancelled. The score is still here.");
    }
  }

  if (submitting) {
    return <section className="screen-enter mx-auto max-w-lg text-center"><div className="surface-card rounded-[2rem] px-8 py-12"><p className="text-sm uppercase tracking-[0.28em] text-pink">Consulting the glitter gears</p><h2 className="mt-4 font-display text-3xl font-bold">The meter is doing very serious math...</h2></div></section>;
  }

  if (error || !result) {
    return <section className="screen-enter mx-auto max-w-lg text-center"><div className="surface-card rounded-[2rem] px-8 py-12"><h2 className="font-display text-3xl font-bold">The meter jammed.</h2><p className="mt-3 text-muted">{error ?? "We could not finish the joke. Try once more."}</p><div className="mt-8 flex justify-center"><Button onClick={onRetry}>TRY AGAIN</Button></div></div></section>;
  }

  return (
    <section className="screen-enter relative mx-auto w-full max-w-xl text-center">
      {result.score >= 50 || result.score < 5 ? <Confetti /> : null}
      <article className="surface-card relative overflow-hidden rounded-[2rem] px-6 py-10 sm:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-pink">{nickname || "Your"}&apos;s completely unofficial reading</p>
        <p className="mt-5 font-display text-7xl font-extrabold text-white sm:text-8xl" aria-label={`Final score ${result.score} percent`}>{result.score}%</p>
        <h2 className="mt-5 font-display text-3xl font-bold text-white">{result.title}</h2>
        <p className="mt-4 text-lg font-semibold text-pink">{result.message}</p>
        <p className="mt-3 text-sm leading-6 text-muted">{result.supportingLine}</p>
        {shortAnswer.trim() ? <blockquote className="mx-auto mt-6 max-w-sm rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm italic text-white">“{shortAnswer.trim()}”<span className="mt-1 block text-xs not-italic text-muted">{nickname || "Your"} on arrival energy</span></blockquote> : null}
        <p className="mt-6 text-xs text-muted">{brand.disclaimer}</p>
      </article>

      <div className="surface-card mt-5 rounded-2xl p-4">
        <p className="text-sm font-semibold text-white">Group chat verdict?</p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {["Accurate", "Absolutely not", "Retake immediately"].map((choice) => (
            <button key={choice} type="button" onClick={() => setReaction(choice)} aria-pressed={reaction === choice} className={`rounded-full border px-3 py-2 text-sm transition ${reaction === choice ? "border-pink bg-pink/20 text-white" : "border-white/15 bg-white/5 text-muted hover:bg-white/10"}`}>{choice}</button>
          ))}
        </div>
        {reaction ? <p className="mt-2 text-xs text-pink">Vote logged: {reaction}. The meter refuses to reconsider.</p> : null}
      </div>

      <div className="mt-5 flex flex-col gap-3">
        <Button onClick={handleShare}>SHARE THIS MESS</Button>
        {partyMode ? <>
          <Button onClick={onNextPlayer}>PASS TO PLAYER {playerCount + 2}</Button>
          <Button variant="secondary" onClick={onFinishParty}>FINISH PARTY & VIEW SCORES</Button>
        </> : <>
          <Button variant="secondary" onClick={onPlayAgain}>PLAY AGAIN</Button>
          <Button variant="secondary" onClick={onTestFriend}>TEST ANOTHER FRIEND</Button>
        </>}
        {shareNote ? <p className="text-sm text-muted">{shareNote}</p> : null}
      </div>
    </section>
  );
}
