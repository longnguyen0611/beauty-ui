export default function PageHero({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative flex h-72 items-center overflow-hidden bg-black px-6 sm:h-80 sm:px-10">
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(212,175,106,0.25),transparent_45%)]"
        aria-hidden
      />
      <div className="relative z-10">
        <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
          {title}
        </h1>
        {subtitle && <p className="mt-2 text-zinc-300">{subtitle}</p>}
      </div>
    </section>
  );
}
