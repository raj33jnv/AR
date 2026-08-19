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
import { SERVICES, DIFFERENTIATORS, PROCESS_STEPS, TESTIMONIALS } from "@/lib/constants";

const DIFF_ICONS = ["🎯", "🔗", "📊", "💎"];

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Marquee />
      <StatsShowcase />

      <section className="section-padding relative">
        <div className="absolute inset-0 dot-pattern opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="What We Do"
              title="Digital Services That Drive Results"
              subtitle="Everything your business needs to grow — from Google rankings and social media to GST, ITR, and CA compliance support."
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

      <section className="section-padding relative overflow-hidden bg-primary noise-overlay">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-accent/8 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Why Us"
              dark
              title="Built for Indian Business Growth"
              subtitle="We partner with local businesses to deliver real, measurable digital results — not vanity metrics."
            />
          </Reveal>
          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DIFFERENTIATORS.map((item, i) => (
              <StaggerItem key={item.title}>
                <div className="glass shine card-hover group h-full rounded-2xl p-7">
                  <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-light/10 text-2xl ring-1 ring-accent-light/15 transition-transform group-hover:scale-110">
                    {DIFF_ICONS[i]}
                  </span>
                  <h3 className="font-display mb-2 text-lg text-white">{item.title}</h3>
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
              subtitle="A proven 4-step framework to take your business from invisible to unstoppable."
            />
          </Reveal>
          <div className="relative">
            <div className="absolute left-8 right-8 top-10 hidden h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent lg:block" />
            <StaggerContainer className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step) => (
                <StaggerItem key={step.step}>
                  <div className="relative text-center">
                    <span className="relative z-10 mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-accent font-display text-2xl text-white shadow-lg shadow-accent/20 ring-4 ring-background">
                      {step.step}
                    </span>
                    <h3 className="font-display mb-2 text-xl text-foreground">{step.title}</h3>
                    <p className="text-body-sm text-muted">{step.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      <PricingPreview />

      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(99,102,241,0.08)_0%,_transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Testimonials"
              title="Loved by Local Businesses"
              subtitle="Real stories from real clients across India."
            />
          </Reveal>
          <StaggerContainer className="grid gap-6 lg:grid-cols-2">
            {TESTIMONIALS.map((t) => (
              <StaggerItem key={t.name}>
                <TestimonialCard
                  quote={t.quote}
                  name={t.name}
                  business={t.business}
                  city={t.city}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
