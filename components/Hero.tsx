import Link from "next/link";

type HeroProps = {
  headline: string;
  subtext: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  compact?: boolean;
};

export default function Hero({
  headline,
  subtext,
  primaryCta,
  secondaryCta,
  compact = false,
}: HeroProps) {
  return (
    <section className={`relative -mt-[73px] overflow-hidden mesh-bg pt-[73px] ${compact ? "pb-16" : "pb-20 sm:pb-24"}`}>
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="absolute -right-20 top-0 h-72 w-72 rounded-full bg-accent/20 blur-[80px]" />

      <div className={`relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${compact ? "py-14 sm:py-16" : "py-20 sm:py-28"}`}>
        <div className="max-w-3xl">
          <h1 className={`font-display text-white ${compact ? "text-display-lg" : "text-display-xl"}`}>
            {headline}
          </h1>
          <p className="text-lead mt-5 text-slate-300">{subtext}</p>
          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-wrap gap-4">
              {primaryCta && (
                <Link href={primaryCta.href} className="btn-primary">
                  {primaryCta.label}
                </Link>
              )}
              {secondaryCta && (
                <Link href={secondaryCta.href} className="btn-secondary">
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 40" fill="none" className="w-full" preserveAspectRatio="none">
          <path d="M0 40V20C360 40 720 0 1080 20C1260 30 1380 35 1440 20V40H0Z" fill="var(--background)" />
        </svg>
      </div>
    </section>
  );
}
