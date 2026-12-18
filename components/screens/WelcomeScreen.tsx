import { brand } from "@/lib/brand";
import { Button } from "@/components/ui/Button";

type WelcomeScreenProps = {
  onStart: (partyMode: boolean) => void;
};

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <section className="screen-enter flex w-full flex-col items-center text-center">
      <div className="surface-card w-full max-w-[440px] rounded-3xl px-5 py-6 sm:px-7 sm:py-7">
        <p className="mb-3 inline-flex items-center rounded-full border border-white/15 bg-white/8 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-pink">
          100% unserious. 0% scientific.
        </p>
        <div className="mb-3 flex justify-center gap-2 text-2xl" aria-hidden="true">
          <span>✨</span><span>🎉</span><span>🌈</span>
        </div>
        <h1 className="font-display text-3xl font-extrabold leading-[1.02] tracking-tight text-white drop-shadow-[0_8px_30px_rgba(255,79,163,0.35)] sm:text-3xl">
          {brand.title}
        </h1>
        <p className="mt-3 text-base font-semibold text-pink sm:text-xl">{brand.tagline}</p>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted sm:text-base sm:leading-7">{brand.subtitle}</p>
        <div className="mt-5 flex flex-col justify-center gap-3">
          <Button onClick={() => onStart(false)} aria-label={brand.startLabel} className="start-pulse min-h-12 max-w-full text-base sm:min-h-14 sm:text-lg">
            {brand.startLabel}
          </Button>
          <Button onClick={() => onStart(true)} variant="secondary" className="max-w-full text-base">
            PASS THE PHONE: PARTY MODE
          </Button>
        </div>
        <p className="mt-4 text-xs leading-5 text-muted">{brand.disclaimer}</p>
      </div>
      <footer className="mt-4 max-w-sm px-3 text-[0.7rem] leading-5 tracking-wide text-muted">{brand.footer} Results stay on this device.</footer>
    </section>
  );
}
