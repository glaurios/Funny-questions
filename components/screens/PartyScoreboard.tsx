"use client";

import type { PartyPlayerResult } from "@/lib/quiz-types";
import { Button } from "@/components/ui/Button";

export function PartyScoreboard({
  players,
  onPlayAgain,
  onHome,
}: {
  players: PartyPlayerResult[];
  onPlayAgain: () => void;
  onHome: () => void;
}) {
  const ranked = [...players].sort((a, b) => b.score - a.score);
  return (
    <section className="screen-enter mx-auto w-full max-w-xl">
      <div className="surface-card rounded-[2rem] px-6 py-8 sm:px-9">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.24em] text-pink">The very unofficial results</p>
        <h2 className="mt-3 text-center font-display text-3xl font-bold text-white">Party scoreboard</h2>
        <p className="mt-2 text-center text-sm text-muted">Ranked by completely meaningless meter points.</p>
        <ol className="mt-7 space-y-3">
          {ranked.map((player, index) => (
            <li key={`${player.nickname}-${index}`} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pink/15 font-display font-bold text-pink">{index + 1}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold text-white">{player.nickname}</span>
                <span className="block truncate text-xs text-muted">{player.title}</span>
              </span>
              <span className="font-display text-xl font-bold text-white">{player.score}%</span>
            </li>
          ))}
        </ol>
        <div className="mt-7 flex flex-col gap-3">
          <Button onClick={onPlayAgain}>ADD ANOTHER PLAYER</Button>
          <Button variant="secondary" onClick={onHome}>BACK TO HOME</Button>
        </div>
      </div>
    </section>
  );
}
