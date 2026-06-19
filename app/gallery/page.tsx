import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Gallery | Monchéri Nail Spa",
};

const PHOTOS = [
  { gradient: "from-rose-200 to-rose-400", height: "h-64" },
  { gradient: "from-amber-200 to-amber-500", height: "h-80" },
  { gradient: "from-stone-300 to-stone-500", height: "h-56" },
  { gradient: "from-pink-200 to-rose-300", height: "h-72" },
  { gradient: "from-orange-200 to-amber-400", height: "h-64" },
  { gradient: "from-zinc-300 to-zinc-500", height: "h-80" },
  { gradient: "from-rose-300 to-amber-300", height: "h-60" },
  { gradient: "from-amber-300 to-rose-400", height: "h-72" },
  { gradient: "from-stone-200 to-stone-400", height: "h-64" },
];

export default function GalleryPage() {
  return (
    <div className="flex-1">
      <Header active="Gallery" />
      <PageHero title="Gallery" subtitle="— Beauty Salon for Nails" />

      <section className="px-6 py-16 sm:px-10">
        <div className="mx-auto max-w-5xl columns-1 gap-4 sm:columns-2 lg:columns-3">
          {PHOTOS.map((photo, i) => (
            <div
              key={i}
              className={`mb-4 overflow-hidden border-2 border-rose-200 ${photo.height}`}
            >
              <div
                className={`h-full w-full bg-gradient-to-br ${photo.gradient}`}
                aria-hidden
              />
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
