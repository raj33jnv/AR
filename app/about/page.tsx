import type { Metadata } from "next";
import { PageHeader } from "@/components/SectionHeading";
import CTABanner from "@/components/CTABanner";
import SectionHeading from "@/components/SectionHeading";
import { TEAM, VALUES, CONTACT, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about AR Business Solutions — a digital agency helping local Indian businesses grow with SEO, websites, and social media.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="About AR Business Solutions"
        description="We're on a mission to help every local Indian business succeed in the digital world."
      />

      <section className="section-padding">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Our Story"
                title="Built for Local Business Growth"
                subtitle=""
                centered={false}
              />
              <p className="mb-4 leading-relaxed text-muted">
                {SITE.name} was founded with a simple belief: every local business in India deserves
                a strong online presence. Too many great businesses remain invisible online while
                competitors with better digital strategies capture their customers.
              </p>
              <p className="leading-relaxed text-muted">
                We combine expertise in SEO, web development, social media, and Google Business
                optimization to provide end-to-end digital solutions tailored for the Indian market.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-2xl bg-primary p-8 text-white shadow-2xl">
              <div className="absolute inset-0 grid-pattern opacity-20" />
              <div className="relative">
                <h3 className="mb-4 text-xl font-bold">Our Mission</h3>
                <p className="leading-relaxed text-slate-300">
                  To empower local Indian businesses with affordable, effective digital marketing
                  that drives real results — more customers, more revenue, and sustainable growth.
                </p>
                <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-500">Service Area</p>
                    <p className="mt-1 font-semibold text-accent-light">{CONTACT.serviceArea}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-500">Based In</p>
                    <p className="mt-1 font-semibold">{CONTACT.location}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding dot-pattern bg-surface/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Values" title="Our Values" subtitle="The principles that guide everything we do." />
          <div className="grid gap-6 sm:grid-cols-3">
            {VALUES.map((value, i) => (
              <div key={value.title} className="card-hover gradient-border p-7 text-center">
                <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-2xl">
                  {["⚡", "🔍", "🤝"][i]}
                </span>
                <h3 className="mb-2 text-lg font-bold text-foreground">{value.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Team" title="Meet Our Team" subtitle="The people behind your digital success." />
          <div className="mx-auto grid max-w-3xl gap-8 sm:grid-cols-2">
            {TEAM.map((member) => (
              <div key={member.name} className="card-hover gradient-border p-7 text-center">
                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-600 font-display text-2xl font-extrabold text-white shadow-md shadow-blue-600/20">
                  {member.name.charAt(0)}
                </div>
                <h3 className="font-bold text-foreground">{member.name}</h3>
                <p className="text-sm font-semibold text-accent">{member.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
