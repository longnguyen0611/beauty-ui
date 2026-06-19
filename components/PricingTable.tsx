import type { PedicureService } from "@/lib/services-data";

export default function PricingTable({
  title,
  services,
  showDetails = false,
}: {
  title: string;
  services: PedicureService[];
  showDetails?: boolean;
}) {
  return (
    <div className="rounded-3xl border border-zinc-100 bg-[repeating-linear-gradient(45deg,rgba(176,141,79,0.05)_0px,rgba(176,141,79,0.05)_1px,transparent_1px,transparent_10px)] p-3 shadow-sm sm:p-6">
      <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-center">
        <h3 className="font-display text-xl font-bold text-zinc-900">
          {title}
        </h3>
      </div>

      <div className="mt-4 overflow-hidden rounded-lg border border-zinc-200 text-left">
        <div className="grid grid-cols-[1fr_auto_auto] bg-zinc-100 text-sm font-semibold text-zinc-700">
          <div className="px-4 py-3" />
          <div className="px-4 py-3">Cash</div>
          <div className="px-4 py-3">Card</div>
        </div>
        {services.map((service, i) => (
          <div
            key={service.name}
            className={`grid grid-cols-[1fr_auto_auto] items-start ${
              i % 2 === 0 ? "bg-zinc-50" : "bg-white"
            }`}
          >
            <div className="px-4 py-4">
              <p className="font-semibold text-gold">{service.name}</p>
              {service.bestSeller && (
                <p className="text-xs font-bold italic text-gold">
                  Best Seller
                </p>
              )}
              {showDetails && service.description && (
                <p className="mt-2 max-w-2xl text-sm text-zinc-600">
                  {service.description}
                </p>
              )}
              {showDetails && service.bullets && (
                <ul className="mt-2 grid max-w-2xl gap-1 text-sm text-zinc-600 sm:grid-cols-2">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span className="text-gold">•</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
              {showDetails && service.addOn && (
                <p className="mt-2 text-xs font-medium italic text-zinc-500">
                  {service.addOn}
                </p>
              )}
            </div>
            <div className="px-4 py-4 font-semibold text-gold">
              {service.cash}
            </div>
            <div className="px-4 py-4 font-semibold text-gold">
              {service.card}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
