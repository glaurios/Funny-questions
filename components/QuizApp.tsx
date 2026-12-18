"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { DramaticReveal } from "@/components/screens/DramaticReveal";
import { ProfileScreen } from "@/components/screens/ProfileScreen";
import { PartyScoreboard } from "@/components/screens/PartyScoreboard";
import { QuizScreen } from "@/components/screens/QuizScreen";
import { ResultsScreen } from "@/components/screens/ResultsScreen";
import { WelcomeScreen } from "@/components/screens/WelcomeScreen";
import type {
  ProfileDetails,
  PublicQuestion,
  QuizResult,
  PartyPlayerResult,
} from "@/lib/quiz-types";

type Screen = "welcome" | "profile" | "quiz" | "results" | "scoreboard";

const emptyProfile: ProfileDetails = {
  nickname: "",
};

const STORAGE_KEY = "gay-o-meter-session";

function readStoredSession(): SessionState {
  if (typeof window === "undefined") return initialSession;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return initialSession;
    const parsed = JSON.parse(raw) as Partial<SessionState>;
    return { ...initialSession, ...parsed, players: parsed.players ?? [] };
  } catch {
    return initialSession;
  }
}

type SessionState = {
  screen: Screen;
  profile: ProfileDetails;
  index: number;
  selectedByQuestion: Record<string, string>;
  shortAnswer: string;
  result: QuizResult | null;
  showReveal: boolean;
  partyMode: boolean;
  players: PartyPlayerResult[];
};

const initialSession: SessionState = {
  screen: "welcome",
  profile: emptyProfile,
  index: 0,
  selectedByQuestion: {},
  shortAnswer: "",
  result: null,
  showReveal: false,
  partyMode: false,
  players: [],
};

export function QuizApp({ questions }: { questions: PublicQuestion[] }) {
  const [session, setSession] = useState<SessionState>(readStoredSession);
  const [hydrated, setHydrated] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submittingRef = useRef(false);

  const requiredCount = useMemo(
    () => questions.filter((question) => question.kind === "multiple-choice").length,
    [questions],
  );

  useEffect(() => {
    const timer = window.setTimeout(() => setHydrated(true), 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  }, [session, hydrated]);

  function resetTo(screen: Screen) {
    setError(null);
    setSubmitting(false);
    setSession({
      ...initialSession,
      screen,
    });
  }

  function saveCurrentPlayer() {
    if (!session.result) return;
    return {
      nickname: session.profile.nickname || `Player ${session.players.length + 1}`,
      score: session.result.score,
      title: session.result.title,
      message: session.result.message,
    } satisfies PartyPlayerResult;
  }

  function addPlayerAndContinue() {
    const player = saveCurrentPlayer();
    if (!player) return;
    setSession((current) => ({
      ...initialSession,
      screen: "profile",
      partyMode: true,
      players: [...current.players, player],
    }));
  }

  function finishParty() {
    const player = saveCurrentPlayer();
    setSession((current) => ({
      ...current,
      screen: "scoreboard",
      players: player ? [...current.players, player] : current.players,
    }));
  }

  async function submitQuiz(answers: Record<string, string>) {
    if (submittingRef.current) {
      return;
    }
    submittingRef.current = true;
    setSubmitting(true);
    setError(null);
    setSession((current) => ({ ...current, screen: "results", result: null }));

    const payload = Object.entries(answers).map(([questionId, optionId]) => ({
      questionId,
      optionId,
    }));

    try {
      const response = await fetch("/api/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: payload }),
      });
      const data = (await response.json()) as QuizResult & { error?: string };
      if (!response.ok) {
        throw new Error(data.error ?? "The meter jammed.");
      }
      setSession((current) => ({
        ...current,
        result: {
          score: data.score,
          title: data.title,
          message: data.message,
          supportingLine: data.supportingLine,
          triggerReveal: data.triggerReveal,
        },
        showReveal: true,
      }));
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "The meter jammed.",
      );
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  function handleQuizNext() {
    const question = questions[session.index];
    if (question.kind === "multiple-choice" && !session.selectedByQuestion[question.id]) {
      return;
    }

    if (session.index === questions.length - 1) {
      if (Object.keys(session.selectedByQuestion).length < requiredCount) {
        setError("Answer every required question before finishing.");
        return;
      }
      void submitQuiz(session.selectedByQuestion);
      return;
    }

    setSession((current) => ({ ...current, index: current.index + 1 }));
  }

  function handleQuizBack() {
    if (session.index === 0) {
      setSession((current) => ({ ...current, screen: "profile" }));
      return;
    }
    setSession((current) => ({ ...current, index: current.index - 1 }));
  }

  if (!hydrated) {
    return (
      <AppShell>
        <p className="text-center text-muted">Warming up the genderizer...</p>
      </AppShell>
    );
  }

  return (
    <AppShell>
      {session.screen === "welcome" ? (
        <WelcomeScreen
          onStart={(partyMode) => setSession({ ...initialSession, screen: "profile", partyMode })}
        />
      ) : null}
      {session.screen === "profile" ? (
        <ProfileScreen
          initial={session.profile}
          partyMode={session.partyMode}
          playerNumber={session.players.length + 1}
          onBack={() => setSession((current) => ({ ...current, screen: "welcome" }))}
          onContinue={(profile) =>
            setSession((current) => ({
              ...current,
              profile,
              screen: "quiz",
              index: current.index,
            }))
          }
        />
      ) : null}
      {session.screen === "quiz" ? (
        <QuizScreen
          questions={questions}
          index={session.index}
          selectedByQuestion={session.selectedByQuestion}
          shortAnswer={session.shortAnswer}
          onSelect={(questionId, optionId) =>
            setSession((current) => ({
              ...current,
              selectedByQuestion: {
                ...current.selectedByQuestion,
                [questionId]: optionId,
              },
            }))
          }
          onShortAnswer={(value) =>
            setSession((current) => ({ ...current, shortAnswer: value }))
          }
          onBack={handleQuizBack}
          onNext={handleQuizNext}
        />
      ) : null}
      {session.screen === "results" && session.showReveal && session.result ? (
        <DramaticReveal
          result={session.result}
          onContinue={() =>
            setSession((current) => ({ ...current, showReveal: false }))
          }
        />
      ) : null}
      {session.screen === "results" && !session.showReveal ? (
        <ResultsScreen
          nickname={session.profile.nickname}
          result={session.result ?? {
            score: 0,
            title: "",
            message: "",
            supportingLine: "",
            triggerReveal: false,
          }}
          submitting={submitting}
          error={error}
          onRetry={() => submitQuiz(session.selectedByQuestion)}
          onPlayAgain={() => resetTo("welcome")}
          onTestFriend={() => resetTo("profile")}
          partyMode={session.partyMode}
          shortAnswer={session.shortAnswer}
          playerCount={session.players.length}
          onNextPlayer={addPlayerAndContinue}
          onFinishParty={finishParty}
        />
      ) : null}
      {session.screen === "scoreboard" ? (
        <PartyScoreboard
          players={session.players}
          onPlayAgain={() => setSession((current) => ({ ...initialSession, screen: "profile", partyMode: true, players: current.players }))}
          onHome={() => resetTo("welcome")}
        />
      ) : null}
    </AppShell>
  );
}
