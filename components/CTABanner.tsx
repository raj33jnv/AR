import Link from "next/link";
import { CONTACT } from "@/lib/constants";

type CTABannerProps = {
  headline?: string;
  subtext?: string;
};

export default function CTABanner({
  headline = "Ready to Grow Your Business Online?",
  subtext = "Get a free consultation and discover how we can help your business thrive in the digital world.",
}: CTABannerProps) {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 mesh-bg" />
      <div className="absolute inset-0 grid-pattern opacity-40" />
      <div className="noise-overlay absolute inset-0" />
      <div className="absolute left-1/2 top-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-white/[0.04] p-10 text-center backdrop-blur-xl sm:p-16">
          <p className="eyebrow eyebrow-light mx-auto mb-6 w-fit">Let&apos;s Talk</p>
          <h2 className="text-display-lg font-display text-white sm:text-[3.25rem]">
            {headline}
          </h2>
          <p className="text-lead mx-auto mt-5 max-w-2xl text-slate-300">{subtext}</p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/contact" className="btn-primary shine px-8 py-4 text-base">
              Book a Free Consultation
            </Link>
            <a href={CONTACT.phoneHref} className="btn-secondary px-8 py-4 text-base">
              Call {CONTACT.phone}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
            <a href={CONTACT.emailHref} className="transition-colors hover:text-accent-light">
              ✉️ {CONTACT.email}
            </a>
            <span className="hidden sm:inline text-white/20">|</span>
            <a href={CONTACT.whatsappHref} className="transition-colors hover:text-[#25D366]">
              💬 WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
