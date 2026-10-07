"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { NAV_LINKS, CONTACT } from "@/lib/constants";
import ThemeToggle from "@/components/ThemeToggle";
import Logo from "@/components/Logo";
import { PhoneIcon } from "@/components/icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Every page opens with a navy hero, so the header starts transparent
  // with light text and becomes a solid, theme-aware bar after scrolling.
  const solid = scrolled || open;

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        solid
          ? "border-b border-border bg-background/90 shadow-sm backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="relative z-10 flex-shrink-0 rounded-lg" aria-label="AshvaGrow — Home">
          {solid ? <Logo size={38} /> : <Logo size={38} onDark />}
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold tracking-tight transition-colors duration-200 ${
                  active
                    ? solid
                      ? "bg-accent-pale text-accent"
                      : "bg-white/10 text-accent-light"
                    : solid
                      ? "text-foreground/75 hover:bg-surface hover:text-foreground"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <ThemeToggle onDark={!solid} />
          <a
            href={CONTACT.phoneHref}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
              solid ? "text-foreground/80 hover:text-accent" : "text-white/90 hover:text-accent-light"
            }`}
          >
            <PhoneIcon className="h-4 w-4" />
            <span className="hidden xl:inline tracking-tight">{CONTACT.phone}</span>
          </a>
          <Link href="/contact" className="btn-primary !px-5 !py-2.5 text-sm">
            Free Consultation
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle onDark={!solid} />
          <button
            type="button"
            className={`rounded-lg p-2 transition-colors ${
              solid
                ? "text-foreground hover:bg-surface"
                : "text-white hover:bg-white/10"
            }`}
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background px-4 pb-6 pt-3 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-4 py-3 text-sm font-semibold tracking-tight transition-colors ${
                  pathname === link.href
                    ? "bg-accent-pale text-accent"
                    : "text-foreground hover:bg-surface"
                }`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={CONTACT.phoneHref}
              className="mt-2 flex items-center gap-2.5 rounded-lg px-4 py-3 text-sm font-semibold text-accent"
            >
              <PhoneIcon className="h-4 w-4" /> {CONTACT.phone}
            </a>
            <Link href="/contact" className="btn-primary mt-3 text-center" onClick={() => setOpen(false)}>
              Get a Free Consultation
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

function MenuIcon() {
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
