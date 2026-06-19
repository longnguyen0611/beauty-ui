export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[85vh] flex-col justify-between overflow-hidden bg-black"
    >
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(176,141,79,0.18),transparent_60%),radial-gradient(ellipse_at_80%_70%,rgba(176,141,79,0.12),transparent_55%)]"
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" aria-hidden />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-8 px-6 text-center">
        <h1 className="font-display text-5xl tracking-wide text-zinc-100/90 sm:text-7xl md:text-8xl">
          Monchéri Nail &amp; Spa
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#book"
            className="border border-gold-light px-8 py-3 text-sm font-semibold tracking-[0.2em] text-gold-light transition hover:bg-gold-light hover:text-black"
          >
            BOOK NOW
          </a>
          <a
            href="/services"
            className="border border-gold-light px-8 py-3 text-sm font-semibold tracking-[0.2em] text-gold-light transition hover:bg-gold-light hover:text-black"
          >
            MENU
          </a>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 divide-y divide-white/10 border-t border-white/10 bg-black/40 backdrop-blur-sm sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        <div className="flex flex-col items-center gap-1 px-6 py-8 text-center">
          <h2 className="font-display text-lg tracking-[0.25em] text-zinc-200">
            CONTACTS
          </h2>
          <a
            href="tel:+12242853097"
            className="text-base text-zinc-300 transition hover:text-gold-light"
          >
            (224) 285-3097
          </a>
        </div>
        <div className="flex flex-col items-center gap-1 px-6 py-8 text-center">
          <h2 className="font-display text-lg tracking-[0.25em] text-zinc-200">
            LOCATION
          </h2>
          <p className="text-base text-zinc-300">
            2820 S Highland Ave, Unit B, Lombard, IL 60148
          </p>
        </div>
      </div>
    </section>
  );
}
