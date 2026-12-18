"use client";

const PIECES = Array.from({ length: 28 }, (_, index) => index);

export function Confetti({ burst = false }: { burst?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {PIECES.map((piece) => (
        <span
          key={piece}
          className={burst ? "confetti-piece confetti-burst" : "confetti-piece"}
          style={{
            left: `${(piece * 17) % 100}%`,
            animationDelay: `${(piece % 8) * 0.12}s`,
            background: piece % 3 === 0 ? "#ff4fa3" : piece % 3 === 1 ? "#8b5cf6" : "#5aa8ff",
          }}
        />
      ))}
    </div>
  );
}
