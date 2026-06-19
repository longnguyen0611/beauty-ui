import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import DecorativeLeaves from "@/components/DecorativeLeaves";

export const metadata: Metadata = {
  title: "Policy | Monchéri Nail Spa",
};

const REFUSAL_REASONS = [
  "Anyone with open or infected wounds on the treatment area.",
  "Anyone with a nail condition or in ill health that we suspect may be contagious, or we fear could be further harmed by our services.",
  "Diabetes Client: Please inform our technician so we can provide our service with proper care. NO CUTTING SERVICES ARE ALLOWED.",
  "Rude, mean, or disrespectful people.",
];

const REFUND_TERMS = [
  "All services are non-refundable.",
  "If your nails become scratched or mis-shaped, we will fix them if you notify the salon at which you received the service within 24 hours of the service.",
  "You must arrange an appointment to have your nails fixed within 7 days after your initial service. We will not offer any refund or credit note because you have simply changed your mind.",
  "We will re-do any service at no cost to you if you are unsatisfied with the quality of the work we do, but you must tell us immediately what you are not satisfied with during the time you are getting your service done. We will not re-do your service at no cost if our technician has already confirmed and cleared the result with you during the service.",
];

export default function PolicyPage() {
  return (
    <div className="flex-1">
      <Header active="Policy" />
      <PageHero title="Policy" subtitle="— Beauty Salon for Nail Spa" />

      <section className="relative overflow-hidden px-6 py-16 sm:px-10">
        <DecorativeLeaves className="pointer-events-none absolute -left-6 top-0 h-56 w-56 text-zinc-200" />
        <DecorativeLeaves className="pointer-events-none absolute -right-6 bottom-0 h-56 w-56 rotate-180 text-zinc-200" />

        <div className="relative mx-auto max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-zinc-900 sm:text-3xl">
            Monchéri Nail Spa&apos;s Services Policy
          </h2>
          <p className="mt-4 text-zinc-700">
            The purpose of this policy is to advise you, our customer, as to
            the services that can be expected from our nail salon, and the
            steps and procedure that can be taken if you, the customer, are
            not satisfied with the services you receive from our nail salon.
          </p>

          <h3 className="mt-10 font-display text-lg font-bold text-gold">
            WE RESERVE THE RIGHT TO REFUSE SERVICE TO:
          </h3>
          <ul className="mt-3 space-y-2 text-zinc-700">
            {REFUSAL_REASONS.map((reason) => (
              <li key={reason} className="flex gap-2">
                <span className="text-gold">•</span>
                {reason}
              </li>
            ))}
          </ul>

          <h3 className="mt-10 font-display text-lg font-bold text-gold">
            REFUNDS, RETURNS and EXCHANGES:
          </h3>
          <ul className="mt-3 space-y-2 text-zinc-700">
            {REFUND_TERMS.map((term) => (
              <li key={term} className="flex gap-2">
                <span className="text-gold">•</span>
                {term}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Footer />
    </div>
  );
}
