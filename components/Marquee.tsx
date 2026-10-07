import { MARQUEE_ITEMS } from "@/lib/constants";

export default function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="marquee-track relative overflow-hidden border-b border-border bg-surface py-4">
      <div className="absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-surface to-transparent" />
      <div className="absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-surface to-transparent" />
      <div className="animate-marquee flex w-max gap-10">
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-3 whitespace-nowrap text-sm font-semibold tracking-wide text-muted"
            aria-hidden={i >= MARQUEE_ITEMS.length}
          >
            <span className="h-1.5 w-1.5 rotate-45 bg-accent-light" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
