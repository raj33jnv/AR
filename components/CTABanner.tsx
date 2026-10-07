import Link from "next/link";
import { CONTACT, getEmailComposeUrl } from "@/lib/constants";
import { ArrowRightIcon, MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";

type CTABannerProps = {
  headline?: string;
  subtext?: string;
};

export default function CTABanner({
  headline = "Ready to Grow Your Business?",
  subtext = "Call or WhatsApp us for a free consultation. We'll tell you honestly what your business needs — no pressure, no confusing talk.",
}: CTABannerProps) {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="mesh-bg noise-overlay absolute inset-0" />
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute left-1/2 top-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-white/[0.04] p-10 text-center backdrop-blur-xl sm:p-14">
          <p className="eyebrow eyebrow-light mx-auto mb-6 w-fit">Let&apos;s Talk</p>
          <h2 className="text-display-lg text-white">{headline}</h2>
          <p className="text-lead mx-auto mt-5 max-w-2xl text-slate-300">{subtext}</p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link href="/contact" className="btn-primary shine px-8 py-4 text-base">
              Book a Free Consultation
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <a href={CONTACT.phoneHref} className="btn-secondary px-8 py-4 text-base">
              <PhoneIcon className="h-4 w-4" />
              {CONTACT.phone}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-slate-400">
            <a
              href={getEmailComposeUrl("Free consultation enquiry")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-accent-light"
            >
              <MailIcon className="h-4 w-4" />
              {CONTACT.email}
            </a>
            <span className="hidden h-4 w-px bg-white/15 sm:block" />
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-[#25D366]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
