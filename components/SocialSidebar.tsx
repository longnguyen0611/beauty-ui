import { SOCIAL_LINKS } from "@/lib/social-links";

export default function SocialSidebar() {
  return (
    <div className="fixed left-0 top-1/2 z-40 flex -translate-y-1/2 flex-col">
      {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          className="flex h-10 w-10 items-center justify-center bg-gold text-black transition hover:bg-gold-light"
        >
          <Icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}
