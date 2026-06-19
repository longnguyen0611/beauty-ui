import Link from "next/link";
import PricingTable from "./PricingTable";
import { PEDICURE_SERVICES } from "@/lib/services-data";

export default function ServicesPreview() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-white px-6 py-20 sm:px-10"
    >
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-3xl font-bold text-gold sm:text-4xl">
          SERVICES (BEST SELLER)
        </h2>

        <div className="mt-10">
          <PricingTable
            title="Pedicure"
            services={PEDICURE_SERVICES.filter((s) => s.bestSeller)}
          />
        </div>

        <Link
          href="/services"
          className="mt-8 inline-block bg-gold px-8 py-3 text-sm font-bold text-white transition hover:bg-gold-light"
        >
          View More
        </Link>
      </div>
    </section>
  );
}
