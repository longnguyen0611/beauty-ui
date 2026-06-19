export default function DecorativeLeaves({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className={className}
      aria-hidden
    >
      <path d="M5 195 C 35 160, 55 130, 95 95" />
      <path d="M20 175 C 35 150, 45 135, 60 115" />
      <path d="M40 155 C 52 140, 62 128, 75 110" />
      <path d="M60 135 C 70 122, 78 112, 88 98" />
      <path d="M15 160 C 30 145, 35 138, 45 122" />
      <path d="M35 130 C 45 118, 52 108, 62 92" />
    </svg>
  );
}
