import Link from "next/link";
import Reveal from "@/components/Reveal";
import PricingCard from "@/components/PricingCard";
import SectionHeading from "@/components/SectionHeading";
import { PRICING_TIERS } from "@/lib/constants";

export default function PricingPreview() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="dot-pattern absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Pricing"
            title="Simple Plans, Clear Prices"
            subtitle="Start small and upgrade as you grow. Proper bills, no hidden charges."
          />
        </Reveal>

        <div className="grid items-stretch gap-8 pt-2 lg:grid-cols-3">
          {PRICING_TIERS.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.08} className="h-full">
              <PricingCard
                name={tier.name}
                originalPrice={tier.originalPrice}
                price={tier.price}
                period={tier.period}
                discount={tier.discount}
                description={tier.description}
                features={tier.features.slice(0, 5)}
                highlighted={tier.highlighted}
                custom={tier.custom}
                cta={tier.cta}
              />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center" delay={0.2}>
          <Link href="/pricing" className="btn-outline">
            Compare All Plans &amp; FAQ
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
