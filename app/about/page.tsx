import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/SectionHeading";
import CTABanner from "@/components/CTABanner";
import SectionHeading from "@/components/SectionHeading";
import Reveal, { StaggerContainer, StaggerItem } from "@/components/Reveal";
import { FEATURE_ICONS, CheckIcon } from "@/components/icons";
import { TEAM, VALUES, CONTACT, SITE } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About AshvaGrow — Marketing & CA Team in Ahmedabad",
  description:
    "Ashva means horse in Sanskrit — strength, speed, loyal partnership. Meet the Ahmedabad team helping Indian businesses win customers online and stay compliant on paper.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="The Story Behind AshvaGrow"
        description="Our mission is simple: more customers for your business online, and all your tax work done on time."
      />

      <section className="section-padding">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <Reveal>
              <SectionHeading
                eyebrow="Our Story"
                title="Strength, Speed & Forward Momentum"
                centered={false}
              />
              <p className="mb-4 leading-relaxed text-muted">
                <strong className="font-semibold text-foreground">Ashva</strong> (अश्व) is the
                Sanskrit word for <em>horse</em> — a symbol of strength, speed, and loyal
                partnership. That&apos;s exactly what we bring to every business we work with:
                powerful momentum, carried in the right direction.
              </p>
              <p className="mb-4 leading-relaxed text-muted">
                {SITE.name} started with a simple belief: every Indian business deserves two
                things — customers finding them easily online, and zero stress about taxes
                and filings. Too many good businesses lose customers simply because they
                can&apos;t be found on Google, while also struggling with GST dates and
                paperwork.
              </p>
              <p className="leading-relaxed text-muted">
                So we built one team that handles both. Your online growth — website, Google,
                Instagram — and your paperwork — ITR, GST, and CA filings. One partner, one
                phone number, zero juggling.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "One team for marketing and government filings",
                  "A simple report every month — real numbers, no jargon",
                  "Prices that fit small business budgets",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-foreground/85">
                    <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-accent-pale text-accent">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mesh-bg relative overflow-hidden rounded-2xl p-8 text-white shadow-2xl shadow-primary/30 sm:p-10">
                <div className="absolute inset-0 grid-pattern" />
                <Image
                  src="/brand/logo-mark-dark.png"
                  alt=""
                  aria-hidden
                  width={300}
                  height={282}
                  className="pointer-events-none absolute -bottom-12 -right-12 opacity-[0.07]"
                />
                <div className="relative">
                  <span className="eyebrow eyebrow-light mb-5">Our Mission</span>
                  <h3 className="font-display mb-4 text-2xl font-bold">
                    Growth without the growing pains
                  </h3>
                  <p className="leading-relaxed text-slate-300">
                    To give Indian businesses honest, affordable marketing and dependable CA
                    support — more customers, more income, and complete peace of mind.
                  </p>
                  <div className="mt-8 grid grid-cols-2 gap-6 border-t border-white/10 pt-6">
                    <div>
                      <p className="text-label text-slate-500">Service Area</p>
                      <p className="mt-1.5 font-semibold text-accent-secondary">{CONTACT.serviceArea}</p>
                    </div>
                    <div>
                      <p className="text-label text-slate-500">Based In</p>
                      <p className="mt-1.5 font-semibold">{CONTACT.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-padding dot-pattern bg-surface/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Values"
              title="The Principles That Guide Us"
              subtitle="How we show up for every client, every day."
            />
          </Reveal>
          <StaggerContainer className="grid gap-6 sm:grid-cols-3">
            {VALUES.map((value) => (
              <StaggerItem key={value.title}>
                <div className="card-hover gradient-border h-full p-7 text-center">
                  <span className="mx-auto mb-5 flex h-13 w-13 items-center justify-center rounded-2xl bg-accent-pale p-3 text-accent ring-1 ring-accent/15">
                    {FEATURE_ICONS[value.icon]}
                  </span>
                  <h3 className="font-display mb-2 text-lg font-bold text-foreground">{value.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{value.description}</p>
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
              eyebrow="Team"
              title="The People Behind Your Growth"
              subtitle="A compact, senior team — digital strategists and compliance experts working side by side."
            />
          </Reveal>
          <StaggerContainer className="mx-auto grid max-w-3xl gap-8 sm:grid-cols-2">
            {TEAM.map((member) => (
              <StaggerItem key={member.name}>
                <div className="card-hover gradient-border h-full p-8 text-center">
                  <div className="font-display mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-2xl font-extrabold text-white ring-2 ring-accent-light/50 dark:bg-primary-light">
                    {member.name.charAt(0)}
                  </div>
                  <h3 className="font-display font-bold text-foreground">{member.name}</h3>
                  <p className="text-sm font-semibold text-accent">{member.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{member.bio}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
