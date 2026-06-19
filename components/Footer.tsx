import Logo from "./Logo";
import { SOCIAL_LINKS } from "@/lib/social-links";

const HOURS = [
  { day: "Mon - Fri", time: "09:30 AM - 07:30 PM" },
  { day: "Saturday", time: "09:30 AM - 06:00 PM" },
  { day: "Sunday", time: "10:30 AM - 05:00 PM" },
];

export default function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-12 sm:px-10 md:grid-cols-3">
        <div className="flex flex-col items-start gap-4">
          <Logo />
          <div className="flex gap-2">
            {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center bg-gold text-white transition hover:bg-gold-light"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg font-bold text-gold">
            Contact
          </h3>
          <a
            href="tel:+12242853097"
            className="mt-2 block text-zinc-700 hover:text-gold"
          >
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
        </div>

        <div className="overflow-hidden rounded-lg border border-zinc-200">
          <iframe
            title="Monchéri Nail Spa location map"
            src="https://www.google.com/maps?q=2820+S+Highland+Ave+Unit+B+Lombard+IL+60148&output=embed"
            width="100%"
            height="220"
            loading="lazy"
            className="block"
          />
        </div>
      </div>

      <div className="bg-gold px-6 py-5 text-center text-sm text-white">
        <p>
          Copyright © {new Date().getFullYear()} Monchéri Nail Spa.{" "}
          <a href="#" className="underline hover:text-white/80">
            Privacy Policy
          </a>
        </p>
        <p className="mt-1 text-white/80">
          Nail salon 60148 · Nail salon Lombard · Nail salon S Highland Ave
        </p>
      </div>
    </footer>
  );
}
