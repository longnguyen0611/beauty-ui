import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import PricingTable from "@/components/PricingTable";
import { PEDICURE_SERVICES, MANICURE_SERVICES } from "@/lib/services-data";

export const metadata: Metadata = {
  title: "Services | Monchéri Nail Spa",
};

export default function ServicesPage() {
  return (
    <div className="flex-1">
      <Header active="Services" />
      <PageHero title="Services" subtitle="— Beauty Salon for Nail Spa" />

      <section className="relative overflow-hidden px-6 py-16 sm:px-10">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(176,141,79,0.08),transparent_40%),radial-gradient(circle_at_85%_80%,rgba(176,141,79,0.08),transparent_40%)]"
          aria-hidden
        />
        <div className="relative mx-auto flex max-w-4xl flex-col gap-12">
          <PricingTable title="Pedicure" services={PEDICURE_SERVICES} showDetails />
          <PricingTable title="Manicure" services={MANICURE_SERVICES} showDetails />
        </div>
      </section>

      <Footer />
    </div>
  );
}
