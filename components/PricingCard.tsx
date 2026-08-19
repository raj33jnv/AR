import Link from "next/link";

type PricingCardProps = {
  name: string;
  originalPrice?: string;
  price: string;
  period: string;
  discount?: string;
  description: string;
  features: readonly string[];
  highlighted?: boolean;
  cta: string;
};

export default function PricingCard({
  name,
  originalPrice,
  price,
  period,
  discount,
  description,
  features,
  highlighted = false,
  cta,
}: PricingCardProps) {
  return (
    <div
      className={`card-hover relative flex flex-col overflow-hidden rounded-2xl p-7 ${
        highlighted
          ? "scale-[1.02] bg-primary text-white shadow-2xl shadow-accent/25 ring-2 ring-accent-light/40"
          : "gradient-border bg-card"
      }`}
    >
      {highlighted && (
        <>
          <div className="absolute inset-0 bg-accent/5" />
          <span className="relative mb-4 inline-block w-fit rounded-full bg-accent px-4 py-1 text-xs font-bold uppercase tracking-wider text-white">
            Most Popular
          </span>
        </>
      )}

      <div className="relative">
        <h3 className={`font-display text-xl ${highlighted ? "text-white" : "text-foreground"}`}>{name}</h3>
        {discount && (
          <span
            className={`mt-3 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${
              highlighted
                ? "bg-accent-light/20 text-accent-muted ring-1 ring-accent-light/30"
                : "bg-accent/10 text-accent"
            }`}
          >
            {discount}
          </span>
        )}
        <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          {originalPrice && (
            <span className={`text-lg line-through ${highlighted ? "text-slate-500" : "text-muted/70"}`}>
              {originalPrice}
            </span>
          )}
          <span className={`font-display text-4xl tracking-tight ${highlighted ? "gradient-text" : "text-accent"}`}>
            {price}
          </span>
          <span className={`text-sm ${highlighted ? "text-slate-400" : "text-muted"}`}>{period}</span>
        </div>
        <p className={`mt-3 text-sm leading-relaxed ${highlighted ? "text-slate-300" : "text-muted"}`}>
          {description}
        </p>
        <p className={`mt-1 text-xs font-medium ${highlighted ? "text-accent-light/80" : "text-accent"}`}>
          Billed annually
        </p>

        <ul className="mt-7 flex-1 space-y-3.5">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-sm">
              <span
                className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-xs ${
                  highlighted ? "bg-accent/30 text-accent-light" : "bg-accent/10 text-accent"
                }`}
              >
                ✓
              </span>
              <span className={highlighted ? "text-slate-200" : "text-foreground/80"}>{feature}</span>
            </li>
          ))}
        </ul>

        <Link
          href="/contact"
          className={`mt-8 block rounded-xl px-4 py-3.5 text-center text-sm font-bold transition-all ${
            highlighted
              ? "btn-primary w-full"
              : "bg-primary text-white hover:bg-primary-light hover:shadow-lg"
          }`}
        >
          {cta}
        </Link>
      </div>
    </div>
  );
}
