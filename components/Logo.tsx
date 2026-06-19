import Link from "next/link";

export default function Logo({ light = false }: { light?: boolean }) {
  const tone = light ? "text-gold-light" : "text-gold";
  return (
    <Link href="/" className={`flex items-center gap-3 ${tone}`}>
      <span className="flex h-12 w-12 items-center justify-center border border-current text-2xl font-display">
        M
      </span>
      <span className="hidden flex-col leading-none sm:flex">
        <span className="font-display text-lg tracking-wide">Monchéri</span>
        <span className="text-[10px] tracking-[0.3em]">MONCHÉRI</span>
      </span>
    </Link>
  );
}
