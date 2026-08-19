import Link from "next/link";
import Image from "next/image";
import { NAV_LINKS, CONTACT, SERVICES, SOCIAL_LINKS, SITE } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden bg-primary text-white">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="lg:col-span-1">
            <Image src="/logo-dark.svg" alt={SITE.name} width={180} height={44} className="mb-5" />
            <p className="text-sm leading-relaxed text-slate-400">{SITE.description.slice(0, 130)}...</p>
            <div className="mt-6 flex gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-xs font-semibold text-slate-400 transition-all hover:bg-accent/20 hover:text-accent-light"
                  aria-label={social.label}
                >
                  {social.platform.slice(0, 2).toUpperCase()}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-label text-slate-500">Quick Links</h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-400 transition-colors hover:text-accent-light">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-label text-slate-500">Services</h3>
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link href={service.href} className="text-sm text-slate-400 transition-colors hover:text-accent-light">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-label text-slate-500">Contact</h3>
            <ul className="space-y-4 text-sm">
              <li>
                <a href={CONTACT.phoneHref} className="group flex items-center gap-3 text-slate-400 transition-colors hover:text-white">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/15 text-accent-light transition-colors group-hover:bg-accent/25">
                    📞
                  </span>
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a href={CONTACT.emailHref} className="group flex items-center gap-3 text-slate-400 transition-colors hover:text-white">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/15 text-accent-light transition-colors group-hover:bg-accent/25">
                    ✉️
                  </span>
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-slate-400">
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent-light">
                  📍
                </span>
                <span>{CONTACT.location}</span>
              </li>
              <li className="pl-12 text-xs text-slate-500">{CONTACT.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p className="text-xs text-slate-600">Crafted for growth · Ahmedabad, India</p>
        </div>
      </div>
    </footer>
  );
}
