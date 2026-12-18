"use client";

import { useState, type FormEvent } from "react";
import type { ProfileDetails } from "@/lib/quiz-types";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";

type ProfileScreenProps = {
  initial: ProfileDetails;
  partyMode: boolean;
  playerNumber: number;
  onBack: () => void;
  onContinue: (profile: ProfileDetails) => void;
};

export function ProfileScreen({ initial, partyMode, playerNumber, onBack, onContinue }: ProfileScreenProps) {
  const [nickname, setNickname] = useState(initial.nickname);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onContinue({ nickname: nickname.trim() || `Player ${playerNumber}` });
  }

  return (
    <section className="screen-enter mx-auto w-full max-w-lg">
      <form onSubmit={handleSubmit} className="surface-card rounded-[2rem] px-6 py-8 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-pink">
          {partyMode ? `Player ${playerNumber}` : "Before the nonsense"}
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold text-white">{partyMode ? "Who’s up?" : "What should we call you?"}</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          {partyMode ? "Enter a nickname, then pass the phone to this player." : "A nickname personalizes your result card. No other personal details needed."}
        </p>
        <div className="mt-6">
          <TextField name="nickname" label="Name or nickname (optional)" autoComplete="nickname" value={nickname} onChange={(event) => setNickname(event.target.value)} />
        </div>
        <div className="mt-8 flex w-full min-w-0 gap-3">
          <Button type="button" variant="secondary" onClick={onBack} className="!h-14 !min-w-0 !w-0 !flex-1 px-3">BACK</Button>
          <Button type="submit" className="!h-14 !min-w-0 !w-0 !flex-1 px-3">LET&apos;S GO</Button>
        </div>
      </form>
    </section>
  );
}
