import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Us | Monchéri Nail Spa",
};

const CORE_VALUES = [
  {
    name: "Excellence",
    description:
      "We strive for excellence in every service we offer, ensuring you receive the highest level of care and attention.",
  },
  {
    name: "Integrity",
    description:
      "We operate with honesty and transparency, building trust and lasting relationships with our clients.",
  },
  {
    name: "Comfort",
    description:
      "Your comfort is our top priority. From the moment you walk through our doors, we want you to feel completely at ease and relaxed.",
  },
];

const STRENGTHS = [
  {
    title: "Highly Skilled Technicians",
    description:
      "Our team of experienced and professional technicians is passionate about their craft. With a keen eye for detail and expertise in the latest nail trends and techniques, we deliver flawless results every time. Whether it's a classic manicure, intricate nail art, or soothing treatments, our team ensures you leave feeling pampered and polished.",
  },
  {
    title: "Cleanliness and Hygiene",
    description:
      "We take hygiene seriously. Our spa follows the highest standards of cleanliness to provide you with a safe and sanitary environment. Every tool is sanitized, and all surfaces are regularly cleaned, so you can relax with peace of mind. Your safety and comfort are at the heart of everything we do.",
  },
  {
    title: "Diverse Service Offerings",
    description:
      "Monchéri Nail Spa is proud to offer a wide range of services to meet your beauty and wellness needs. From luxurious manicures and pedicures to relaxing massages, we have something for everyone. Our services are designed to pamper you from head to toe, ensuring a complete relaxation experience.",
  },
  {
    title: "Unique Offerings and Promotions",
    description:
      "We love making every visit special! In addition to our expert services, we offer unique promotions and seasonal deals that give you the best value. From special packages to limited-time discounts, we keep our offerings fresh and exciting so that you can indulge without the guilt. Be sure to check out our current promotions for exclusive deals!",
  },
];

export default function AboutUsPage() {
  return (
    <div className="flex-1">
      <Header active="About Us" />

      <section className="relative flex h-72 items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#5c4326,#2b2018)] sm:h-96">
        <div className="absolute inset-0 bg-black/40" aria-hidden />
        <h1 className="relative font-display text-4xl font-bold text-white sm:text-5xl">
          About Us
        </h1>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16 text-center sm:px-10">
        <h2 className="font-display text-3xl font-bold text-zinc-900 sm:text-4xl">
          At Monchéri Nail Spa
        </h2>
        <p className="mt-6 text-zinc-700">
          We believe in providing more than just beauty treatments — we
          create experiences that leave you feeling pampered, relaxed, and
          rejuvenated. We&apos;re dedicated to delivering top-notch nail and
          spa services in a tranquil and welcoming environment. We aim to
          provide high-quality, personalized treatments that cater to your
          individual needs, leaving you feeling refreshed and confident. Our
          goal is to create an oasis of relaxation where beauty and comfort
          come together seamlessly.
        </p>

        <h3 className="mt-12 font-display text-xl font-bold text-gold">
          Core Values That Guide Us
        </h3>

        <div className="mt-8 grid grid-cols-1 gap-10 sm:grid-cols-3">
          {CORE_VALUES.map((value, i) => (
            <div key={value.name} className="flex flex-col items-center gap-3">
              <div
                className={`h-28 w-28 rounded-full bg-gradient-to-br ${
                  ["from-rose-700 to-zinc-900", "from-amber-700 to-zinc-900", "from-stone-500 to-zinc-800"][i]
                }`}
                aria-hidden
              />
              <h4 className="font-display text-lg font-bold text-gold">
                {value.name}
              </h4>
              <p className="text-sm text-zinc-700">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#fbf3ec] px-6 py-16 sm:px-10">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-display text-3xl font-bold text-indigo-950 sm:text-4xl">
            Our Strengths
          </h2>
          <p className="mt-3 text-zinc-700">
            At Monchéri Nail Spa, we are proud to offer a range of strengths
            that set us apart:
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STRENGTHS.map((s) => (
              <div
                key={s.title}
                className="flex flex-col gap-3 bg-gold px-5 py-6 text-left text-white"
              >
                <h3 className="font-display text-lg font-bold">{s.title}</h3>
                <p className="text-sm text-white/90">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
