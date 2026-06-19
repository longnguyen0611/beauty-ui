export type PedicureService = {
  name: string;
  bestSeller?: boolean;
  cash: string;
  card: string;
  description?: string;
  bullets?: string[];
  addOn?: string;
};

export const PEDICURE_SERVICES: PedicureService[] = [
  {
    name: "Spa Pedicure",
    cash: "$37+",
    card: "$37.74+",
    description:
      "If you're short on time, our Express Spa Pedicure is perfect for you! It includes everything you need for a relaxing and pampering foot treatment, like nail trimming, shaping, cuticle care, massage, a warm towel wrap, and a buff or polish.",
  },
  {
    name: "Signature Deluxe",
    bestSeller: true,
    cash: "$52+",
    card: "$53.04+",
    description:
      "Unwind and indulge in our Signature Deluxe treatment. It's a heavenly experience that includes a soothing sugar scrub, a rejuvenating callus treatment, a relaxing 10-minute foot massage, and a warm, fluffy towel wrap. Let the pampering begin!",
  },
  {
    name: "Oat Milk And Brown Sugar Pedicure",
    bestSeller: true,
    cash: "$65+",
    card: "$66.30+",
    bullets: [
      "Purifying soak baths to cleanse and soothe the skin.",
      "Steam massage to relax muscles and enhance circulation.",
      "A detox masque to cleanse the skin of impurities, excess oil, and toxins.",
      "Warm towel wrap and paraffin wax treatment will melt away your worries and soothe your tired feet.",
      "A gentle exfoliation using our sugar scrub.",
    ],
  },
  {
    name: "Collagen Pedicure",
    bestSeller: true,
    cash: "$75+",
    card: "$76.50+",
    description:
      "A luxurious treatment infused with collagen to firm, hydrate, and revive tired feet, finished with a warm towel wrap and an extended massage.",
  },
];

export const MANICURE_SERVICES: PedicureService[] = [
  {
    name: "Spa Manicure",
    cash: "$25+",
    card: "$25.50+",
    description:
      "A relaxing manicure that includes nail trimming, shaping, cuticle care, a soothing hand massage, and a buff or polish of your choice.",
    addOn: "(Add-on Gel Polish – $20)",
  },
  {
    name: "No Chip Mani",
    cash: "$45",
    card: "$45.90",
  },
  {
    name: "Monchéri Signature Manicure",
    cash: "$47+",
    card: "$47.94+",
    description:
      "Our signature treatment featuring an exfoliating scrub, hydrating mask, and an extended massage for soft, healthy-looking hands.",
    addOn: "(Add-on Gel Polish – $20)",
  },
];
