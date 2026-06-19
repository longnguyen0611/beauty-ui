import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import SocialIconRow from "@/components/SocialIconRow";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Monchéri Nail Spa",
};

const HOURS = [
  { day: "Mon - Fri", time: "09:30 AM - 07:30 PM" },
  { day: "Saturday", time: "09:30 AM - 06:00 PM" },
  { day: "Sunday", time: "10:30 AM - 05:00 PM" },
];

export default function ContactUsPage() {
  return (
    <div className="flex-1">
      <Header active="Contact Us" />
      <PageHero title="Contact Us" subtitle="— Beauty Salon for Nail Spa" />

      <section className="px-6 py-16 sm:px-10">
        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
          <div className="h-72 w-full bg-gradient-to-br from-amber-200 via-rose-200 to-amber-400 sm:h-full" />

          <div>
            <h3 className="font-display text-lg font-bold text-gold">Contact</h3>
            <a href="tel:+12242853097" className="mt-2 block text-zinc-700 hover:text-gold">
              (224) 285-3097
            </a>
            <p className="mt-1 text-zinc-700">
              2820 S Highland Ave, Unit B, Lombard, IL 60148
            </p>

            <h3 className="mt-6 font-display text-lg font-bold text-gold">
              Business Hours
            </h3>
            <ul className="mt-2 space-y-1 text-zinc-700">
              {HOURS.map((h) => (
                <li key={h.day}>
                  {h.day}: {h.time}
                </li>
              ))}
            </ul>

            <h3 className="mt-6 font-display text-lg font-bold text-gold">Social</h3>
            <div className="mt-3 flex justify-start">
              <SocialIconRow rounded />
            </div>

            <ContactForm />
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-lg border border-zinc-200">
          <iframe
            title="Monchéri Nail Spa location map"
            src="https://www.google.com/maps?q=2820+S+Highland+Ave+Unit+B+Lombard+IL+60148&output=embed"
            width="100%"
            height="320"
            loading="lazy"
            className="block"
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}
