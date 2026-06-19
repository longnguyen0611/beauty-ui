import SocialIconRow from "./SocialIconRow";

function Squiggle() {
  return (
    <svg
      viewBox="0 0 400 16"
      className="mx-auto h-4 w-72 text-zinc-400"
      aria-hidden
    >
      <path
        d="M0 8c8-8 16-8 24 0s16 8 24 0 16-8 24 0 16 8 24 0 16-8 24 0 16 8 24 0 16-8 24 0 16 8 24 0 16-8 24 0 16 8 24 0 16-8 24 0 16 8 24 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export default function FollowUs() {
  return (
    <section className="bg-[#f7e3d8] px-6 py-16 text-center">
      <Squiggle />
      <h2 className="mt-6 font-display text-3xl font-bold text-zinc-900">
        Follow Us
      </h2>
      <p className="mt-2 text-zinc-700">
        Don&apos;t miss promotions, follow us for the latest news
      </p>

      <div className="mt-6">
        <SocialIconRow />
      </div>

      <Squiggle />
    </section>
  );
}
