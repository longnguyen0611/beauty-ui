import { SOCIAL_LINKS } from "@/lib/social-links";

export default function SocialIconRow({
  rounded = false,
  size = "h-11 w-11",
}: {
  rounded?: boolean;
  size?: string;
}) {
  return (
    <div className="flex items-center justify-center gap-3">
      {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          className={`flex ${size} items-center justify-center bg-gold text-white transition hover:bg-gold-light ${
            rounded ? "rounded-full" : "rounded-md"
          }`}
        >
          <Icon className="h-5 w-5" />
        </a>
      ))}
    </div>
  );
}
