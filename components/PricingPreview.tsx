import Link from "next/link";
import Reveal from "@/components/Reveal";
import PricingCard from "@/components/PricingCard";
import { PRICING_TIERS } from "@/lib/constants";

export default function PricingPreview() {
  return (
    <section className="section-padding relative overflow-hidden bg-surface/80">
      <div className="absolute inset-0 dot-pattern opacity-50" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 text-center">
          <span className="eyebrow mb-4">Pricing</span>
          <h2 className="text-display-lg font-display text-foreground">
            Plans for Every Business
          </h2>
          <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-gradient-to-r from-accent to-accent-secondary" />
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
            Transparent annual pricing — no surprises. Start small, scale as you grow.
          </p>
        </Reveal>

        <div className="grid items-start gap-8 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <Reveal key={tier.name} delay={0.1}>
              <PricingCard
                name={tier.name}
                originalPrice={tier.originalPrice}
                price={tier.price}
                period={tier.period}
                discount={tier.discount}
                description={tier.description}
                features={tier.features.slice(0, 5)}
                highlighted={tier.highlighted}
                cta={tier.cta}
              />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center" delay={0.2}>
          <Link href="/pricing" className="btn-outline">
            Compare All Plans & FAQ
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
