import Link from "next/link";

export default function AboutPreview() {
  return (
    <section id="about" className="grid grid-cols-1 md:grid-cols-2">
      <div
        className="min-h-[320px] bg-[repeating-linear-gradient(135deg,#d8c4a8_0px,#d8c4a8_18px,#c9ad85_18px,#c9ad85_36px)]"
        aria-hidden
      />

      <div className="flex flex-col gap-4 bg-[#f7e3d8] px-8 py-12 sm:px-14">
        <h2 className="font-display text-3xl font-bold text-gold sm:text-4xl">
          ABOUT US
        </h2>
        <p className="text-zinc-700">
          At Monchéri Nail Spa, we believe in providing more than just beauty
          treatments — we create experiences that leave you feeling pampered,
          relaxed, and rejuvenated. We&apos;re dedicated to delivering
          top-notch nail and spa services in a tranquil and welcoming
          environment. We aim to provide high-quality, personalized
          treatments that cater to your individual needs, leaving you feeling
          refreshed and confident. Our goal is to create an oasis of
          relaxation where beauty and comfort come together seamlessly.
        </p>
        <p className="text-zinc-700">
          <span className="font-bold text-zinc-900">Monchéri Nail Spa</span>{" "}
          is located at 2820 S Highland Ave, Unit B, Lombard, IL 60148, United
          States.
        </p>
        <Link
          href="/about-us"
          className="mt-2 inline-block w-fit bg-gold px-6 py-3 text-sm font-bold text-white transition hover:bg-gold-light"
        >
          Read More
        </Link>
      </div>
    </section>
  );
}
