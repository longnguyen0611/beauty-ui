"use client";

import { useEffect, useState } from "react";

const FEATURES = [
  "GENTLE ON SKIN",
  "100% CRUELTY FREE",
  "FRESHLY HANDMADE",
  "BOTANICAL-RICH",
];

export default function PromoModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Spring pedicure promotion"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative w-full max-w-sm overflow-hidden bg-zinc-950 shadow-2xl shadow-black/60"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close promotion"
          onClick={() => setOpen(false)}
          className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center bg-black text-white transition hover:bg-gold hover:text-black"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
          </svg>
        </button>

        <div className="flex items-center gap-2 bg-gradient-to-r from-rose-900 via-rose-800 to-fuchsia-900 px-4 py-3">
          <span className="flex h-8 w-8 items-center justify-center border border-gold-light font-display text-sm text-gold-light">
            M
          </span>
          <span className="font-display text-xs tracking-[0.3em] text-gold-light">
            MONCHERI
          </span>
        </div>

        <div className="relative flex flex-col gap-3 bg-[radial-gradient(circle_at_20%_20%,rgba(233,150,90,0.35),transparent_55%),radial-gradient(circle_at_75%_60%,rgba(168,85,247,0.25),transparent_55%),linear-gradient(180deg,#1c1917,#0a0a0a)] px-6 pt-8 pb-6">
          <p className="font-script text-6xl leading-none text-white">Lush</p>
          <p className="font-script text-4xl leading-tight text-zinc-200">
            Pedicure
          </p>
          <p className="text-lg text-zinc-100">
            from <span className="font-semibold text-gold-light">80$</span>
          </p>

          <div className="mt-2 flex justify-center gap-3 text-3xl" aria-hidden>
            <span className="text-orange-300">●</span>
            <span className="text-purple-300">●</span>
            <span className="text-rose-200">●</span>
          </div>

          <div className="mt-2 border-t border-white/10 pt-4">
            <p className="font-display text-lg text-zinc-100">
              Limited time edition-
              <br />
              Spring pedicure
            </p>
          </div>

          <ul className="mt-2 grid grid-cols-2 gap-2 text-[11px] tracking-wide text-zinc-300">
            {FEATURES.map((feature) => (
              <li key={feature} className="flex items-center gap-1">
                <span className="text-gold-light">•</span>
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-3 border-t border-white/10 pt-4 text-sm text-zinc-200">
            <p>
              book now:{" "}
              <a href="tel:+12242853097" className="text-gold-light">
                224-285-3097
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
