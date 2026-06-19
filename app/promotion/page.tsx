import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Promotion | Monchéri Nail Spa",
};

const PROMOTIONS = [
  {
    title: "10% OFF Birthday Discount",
    lines: [
      "Enjoy 10% off during your birthday week!",
      "Offer valid within 7 days of your birth date with Valid ID.",
    ],
  },
  {
    title: "10% OFF for New Clients",
    lines: ["Must mention offer at checkout.", "Valid for first-time clients only."],
  },
];

export default function PromotionPage() {
  return (
    <div className="flex-1">
      <Header active="Promotion" />
      <PageHero title="Promotion" subtitle="— Beauty Salon for Nail Spa" />

      <section className="px-6 py-16 sm:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-gold sm:text-4xl">
            PROMOTIONS
          </h2>

          <div className="mt-10 flex flex-col gap-10">
            {PROMOTIONS.map((promo) => (
              <div key={promo.title}>
                <h3 className="font-display text-xl font-bold text-zinc-900">
                  {promo.title}
                </h3>
                <div className="mt-2 text-zinc-700">
                  {promo.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <p className="mt-3 text-sm italic text-zinc-500">
                  Cannot be combined with other offers.
                  <br />
                  Restrictions may apply.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
