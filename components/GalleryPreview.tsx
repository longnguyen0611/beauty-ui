import Link from "next/link";

const SWATCHES = [
  "from-rose-800 to-zinc-900",
  "from-zinc-700 to-zinc-900",
  "from-stone-500 to-zinc-800",
  "from-zinc-800 to-black",
];

export default function GalleryPreview() {
  return (
    <section id="gallery" className="bg-white py-16">
      <div className="grid grid-cols-2 sm:grid-cols-4">
        {SWATCHES.map((swatch, i) => (
          <div
            key={i}
            className={`aspect-square bg-gradient-to-br ${swatch}`}
            aria-hidden
          />
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Link
          href="/services"
          className="bg-gold px-8 py-3 text-sm font-bold text-white transition hover:bg-gold-light"
        >
          See More
        </Link>
      </div>
    </section>
  );
}
