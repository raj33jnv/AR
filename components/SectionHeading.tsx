import Link from "next/link";

type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  centered?: boolean;
  eyebrow?: string;
  dark?: boolean;
};

export default function SectionHeading({
  title,
  subtitle,
  centered = true,
  eyebrow,
  dark = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${centered ? "text-center" : ""}`}>
      {eyebrow && (
        <span
          className={`eyebrow mb-4 ${centered ? "mx-auto" : ""} block w-fit ${
            dark ? "eyebrow-light" : ""
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-display-lg font-display ${
          dark ? "text-white" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      <div
        className={`mt-4 h-px w-12 bg-gradient-to-r from-accent to-accent-secondary/40 ${
          centered ? "mx-auto" : ""
        }`}
      />
      {subtitle && (
        <p
          className={`text-lead mt-5 ${centered ? "mx-auto max-w-2xl" : "max-w-2xl"} ${
            dark ? "text-slate-400" : "text-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

type PageHeaderProps = {
  title: string;
  description: string;
  eyebrow?: string;
};

export function PageHeader({ title, description, eyebrow }: PageHeaderProps) {
  return (
    <section className="relative -mt-[65px] overflow-hidden mesh-bg pt-[65px]">
      <div className="absolute inset-0 grid-pattern opacity-40" />
      <div className="absolute -right-20 top-0 h-64 w-64 rounded-full bg-accent/15 blur-[80px]" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        {eyebrow && <span className="eyebrow eyebrow-light mb-4">{eyebrow}</span>}
        <h1 className="text-display-lg font-display max-w-3xl text-white">{title}</h1>
        <p className="text-lead mt-5 max-w-2xl text-slate-300">{description}</p>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 40" fill="none" className="w-full" preserveAspectRatio="none">
          <path d="M0 40V20C360 40 720 0 1080 20C1260 30 1380 35 1440 20V40H0Z" fill="var(--background)" />
        </svg>
      </div>
    </section>
  );
}

export function Breadcrumb({
  items,
  light = false,
}: {
  items: { label: string; href?: string }[];
  light?: boolean;
}) {
  return (
    <nav className="mb-6 flex flex-wrap items-center gap-1 text-sm" aria-label="Breadcrumb">
      {items.map((item, i) => (
        <span key={item.label} className="flex items-center gap-1">
          {i > 0 && <span className={light ? "text-slate-300" : "text-slate-500"}>/</span>}
          {item.href ? (
            <Link
              href={item.href}
              className={`font-medium transition-colors hover:text-accent ${
                light ? "text-muted hover:text-accent" : "text-slate-400 hover:text-accent-light"
              }`}
            >
              {item.label}
            </Link>
          ) : (
            <span className={`font-medium ${light ? "text-foreground" : "text-white"}`}>{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
