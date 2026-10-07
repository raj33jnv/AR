import Link from "next/link";
import Logo from "@/components/Logo";
import { NAV_LINKS, CONTACT, SERVICES, SOCIAL_LINKS, SITE, getEmailComposeUrl } from "@/lib/constants";
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  ClockIcon,
  InstagramIcon,
  FacebookIcon,
  LinkedInIcon,
} from "@/components/icons";

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  Instagram: <InstagramIcon className="h-4.5 w-4.5" />,
  Facebook: <FacebookIcon className="h-4.5 w-4.5" />,
  LinkedIn: <LinkedInIcon className="h-4.5 w-4.5" />,
};

export default function Footer() {
  return (
    <footer className="mesh-bg relative mt-auto text-white">
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-light/60 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.4fr] lg:gap-8">
          <div>
            <Link href="/" aria-label="AshvaGrow — Home" className="inline-block">
              <Logo onDark size={40} />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">
              One team for your whole business — website, Google, social media, plus GST,
              ITR &amp; CA filings. Based in Ahmedabad, serving all of India.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-slate-400 ring-1 ring-white/10 transition-all hover:bg-accent/20 hover:text-accent-light hover:ring-accent-light/30"
                  aria-label={social.label}
                >
                  {SOCIAL_ICONS[social.platform]}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-label mb-5 text-slate-500">Company</h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-accent-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-label mb-5 text-slate-500">Services</h3>
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="text-sm text-slate-400 transition-colors hover:text-accent-light"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-label mb-5 text-slate-500">Get in Touch</h3>
            <ul className="space-y-4 text-sm">
              <li>
                <a
                  href={CONTACT.phoneHref}
                  className="group flex items-center gap-3 text-slate-400 transition-colors hover:text-white"
                >
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent-light ring-1 ring-accent-light/20 transition-colors group-hover:bg-accent/25">
                    <PhoneIcon className="h-4 w-4" />
                  </span>
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a
                  href={getEmailComposeUrl("Enquiry from your website")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-slate-400 transition-colors hover:text-white"
                >
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent-light ring-1 ring-accent-light/20 transition-colors group-hover:bg-accent/25">
                    <MailIcon className="h-4 w-4" />
                  </span>
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent-light ring-1 ring-accent-light/20">
                  <MapPinIcon className="h-4 w-4" />
                </span>
                {CONTACT.location}
              </li>
              <li className="flex items-center gap-3 text-slate-500">
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
                  <ClockIcon className="h-4 w-4" />
                </span>
                {CONTACT.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-xs text-slate-500">
            <Link href="/privacy-policy" className="transition-colors hover:text-slate-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-slate-300">
              Terms of Service
            </Link>
            <span className="hidden sm:inline">Made with pride in {CONTACT.location.split(",")[0]}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
