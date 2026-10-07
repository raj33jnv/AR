import type { Metadata } from "next";
import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import CTABanner from "@/components/CTABanner";
import HomeHero from "@/components/HomeHero";
import Marquee from "@/components/Marquee";
import StatsShowcase from "@/components/StatsShowcase";
import FeaturedWork from "@/components/FeaturedWork";
import PricingPreview from "@/components/PricingPreview";
import Reveal, { StaggerContainer, StaggerItem } from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { FEATURE_ICONS } from "@/components/icons";
import { SERVICES, DIFFERENTIATORS, PROCESS_STEPS, TESTIMONIALS } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Digital Marketing & CA Services in Ahmedabad",
    description:
      "More customers from Google, a website that works, and GST & ITR filed on time. AshvaGrow is a marketing + CA team in Ahmedabad working with businesses across India.",
    path: "/",
  }),
  title: { absolute: "AshvaGrow — Digital Marketing & CA Services in Ahmedabad" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Marquee />
      <StatsShowcase />

      <section className="section-padding relative">
        <div className="dot-pattern absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="What We Do"
              title="One Team for Everything Your Business Needs"
              subtitle="From getting found on Google to filing your GST on time — stop juggling five different vendors. AshvaGrow handles it all."
            />
          </Reveal>
          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <StaggerItem key={service.slug}>
                <ServiceCard
                  title={service.title}
                  description={service.shortDescription}
                  icon={service.icon}
                  href={service.href}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
          <Reveal className="mt-12 text-center" delay={0.2}>
            <Link href="/services" className="btn-outline">
              Explore All Services
            </Link>
          </Reveal>
        </div>
      </section>

      <FeaturedWork />

      <section className="mesh-bg section-padding noise-overlay relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-accent/10 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Why AshvaGrow"
              dark
              title="Why Business Owners Choose Us"
              subtitle="Real results you can see — more calls, more customers, and no missed deadlines."
            />
          </Reveal>
          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DIFFERENTIATORS.map((item) => (
              <StaggerItem key={item.title}>
                <div className="glass shine card-hover group h-full rounded-2xl p-7">
                  <span className="mb-5 flex h-13 w-13 items-center justify-center rounded-2xl bg-accent-light/10 p-3 text-accent-secondary ring-1 ring-accent-light/20 transition-transform group-hover:scale-110">
                    {FEATURE_ICONS[item.icon]}
                  </span>
                  <h3 className="font-display mb-2 text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-body-sm leading-relaxed text-slate-400">{item.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Our Process"
              title="How We Work"
              subtitle="Four simple steps — clear, quick, and stress-free from day one."
            />
          </Reveal>
          <div className="relative">
            <div className="absolute left-8 right-8 top-10 hidden h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent lg:block" />
            <StaggerContainer className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step) => (
                <StaggerItem key={step.step}>
                  <div className="relative text-center">
                    <span className="font-display relative z-10 mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-light to-accent text-2xl font-bold text-white shadow-lg shadow-accent/25 ring-4 ring-background">
                      {step.step}
                    </span>
                    <h3 className="font-display mb-2 text-xl font-bold text-foreground">{step.title}</h3>
                    <p className="text-body-sm text-muted">{step.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      <PricingPreview />

      <section className="section-padding relative overflow-hidden bg-surface/70">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--accent-glow)_0%,_transparent_60%)] opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Testimonials"
              title="Trusted by Business Owners Like You"
              subtitle="Real stories from our clients in Ahmedabad — real shops, real numbers."
            />
          </Reveal>
          <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <StaggerItem key={t.name}>
                <TestimonialCard quote={t.quote} name={t.name} business={t.business} city={t.city} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
