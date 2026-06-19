import Logo from "./Logo";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "Promotion", href: "/promotion" },
  { label: "Policy", href: "/policy" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact-us" },
];

export default function Header({ active = "Home" }: { active?: string }) {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-6 border-b border-zinc-100 bg-white px-6 py-4 sm:px-10">
      <Logo />

      <nav className="hidden items-center gap-8 lg:flex">
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className={
              link.label === active
                ? "border-b-2 border-gold pb-1 text-sm font-medium text-gold"
                : "text-sm font-medium text-zinc-700 transition hover:text-gold"
            }
          >
            {link.label}
          </a>
        ))}
      </nav>

      <a
        href="#book"
        className="hidden shrink-0 bg-gold px-6 py-3 text-sm font-bold tracking-wide text-white transition hover:bg-gold-light sm:inline-block"
      >
        BOOK NOW
      </a>
    </header>
  );
}
