import type { ReactNode } from "react";
import { Background } from "./Background";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-dvh overflow-hidden">
      <Background />
      <a
        href="#main-content"
        className="absolute left-4 top-4 z-50 -translate-y-20 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-black focus:translate-y-0"
      >
        Skip to content
      </a>
      <main
        id="main-content"
        className="relative z-10 mx-auto flex min-h-dvh w-full max-w-3xl flex-col justify-center px-5 py-10 sm:px-8"
      >
        {children}
      </main>
    </div>
  );
}
