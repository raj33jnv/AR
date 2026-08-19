"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CONTACT } from "@/lib/constants";

const words = ["Online", "on Google", "on Social", "Locally"];

export default function HomeHero() {
  return (
    <section className="noise-overlay relative -mt-[73px] overflow-hidden mesh-bg pt-[73px]">
      <div className="absolute inset-0 grid-pattern opacity-60" />
      <div className="absolute -left-32 top-20 h-[28rem] w-[28rem] rounded-full bg-accent/25 blur-[120px] animate-pulse-glow" />
      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-accent-secondary/20 blur-[100px] animate-pulse-glow" style={{ animationDelay: "2s" }} />

      <div className="pointer-events-none absolute right-[10%] top-[20%] hidden h-64 w-64 rounded-full border border-white/[0.06] lg:block hero-ring" />
      <div className="pointer-events-none absolute right-[12%] top-[22%] hidden h-48 w-48 rounded-full border border-accent/20 lg:block hero-ring" style={{ animationDirection: "reverse", animationDuration: "15s" }} />

      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-20 sm:px-6 sm:pb-32 sm:pt-28 lg:px-8 lg:pb-40">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <div className="eyebrow eyebrow-light mb-8">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-light opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-light" />
              </span>
              #1 Digital Partner · Ahmedabad
            </div>

            <h1 className="text-display-xl font-display text-white">
              Grow Your
              <br />
              Business{" "}
              <span className="text-shimmer inline-block">Online</span>
            </h1>

            <motion.p
              className="text-lead mt-7 max-w-xl text-slate-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              SEO, websites, social media & Google Business — one elite team
              helping Indian businesses dominate digital and win customers daily.
            </motion.p>

            <div className="mt-6 flex flex-wrap gap-2">
              {words.map((w) => (
                <span
                  key={w}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-slate-300 backdrop-blur-sm"
                >
                  {w}
                </span>
              ))}
            </div>

            <motion.div
              className="mt-10 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <Link href="/contact" className="btn-primary shine px-8 py-4">
                Get Free Consultation
                <ArrowIcon />
              </Link>
              <a href={CONTACT.phoneHref} className="btn-secondary px-8 py-4">
                <PhoneIcon />
                {CONTACT.phone}
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative mx-auto w-full max-w-lg pb-6 lg:max-w-none"
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <div className="animate-float">
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-accent/15 blur-2xl" />
                <div className="glass relative overflow-hidden rounded-2xl p-1 shadow-2xl shadow-black/40">
                  <div className="rounded-xl bg-primary-light/95 p-6 sm:p-7">
                    <div className="mb-6 flex items-start justify-between gap-3">
                      <div>
                        <p className="text-label text-slate-500">Live Dashboard</p>
                        <p className="font-display mt-1 text-xl text-white">Growth Analytics</p>
                      </div>
                      <div className="flex flex-shrink-0 flex-col items-end gap-2">
                        <span className="rounded-full bg-accent-light/15 px-3 py-1.5 text-xs font-semibold text-accent-muted ring-1 ring-accent-light/25">
                          ↑ 247%
                        </span>
                        <div className="flex gap-2">
                          <span className="rounded-lg bg-white/[0.06] px-2.5 py-1.5 text-[10px] font-medium text-slate-300 ring-1 ring-white/10">
                            GMB ★ 4.9
                          </span>
                          <span className="rounded-lg bg-accent-light/10 px-2.5 py-1.5 text-[10px] font-semibold text-accent-muted ring-1 ring-accent-light/20">
                            +18 Leads
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mb-6 grid grid-cols-3 gap-3">
                      <MetricCard label="Rank" value="#1" sub="Google" />
                      <MetricCard label="Traffic" value="12.4K" sub="/month" />
                      <MetricCard label="Leads" value="89" sub="Active" />
                    </div>

                    <div className="rounded-xl bg-white/[0.04] p-4 ring-1 ring-white/10">
                      <div className="mb-3 flex h-24 items-end justify-between gap-1.5">
                        {[40, 55, 45, 70, 60, 85, 75, 95, 88, 100].map((h, i) => (
                          <div
                            key={i}
                            className="bar-animate flex-1 rounded-t-md bg-gradient-to-t from-accent to-accent-light"
                            style={{
                              height: `${h * 0.85}px`,
                              animationDelay: `${i * 0.08}s`,
                            }}
                          />
                        ))}
                      </div>
                      <p className="text-label text-slate-500">Organic traffic · 10 months</p>
                    </div>

                    <div className="mt-4 flex items-center gap-3 rounded-xl bg-accent-light/10 p-3.5 ring-1 ring-white/10">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-sm font-semibold text-white">
                        ✓
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">Full-Stack Digital</p>
                        <p className="text-body-sm text-slate-400">SEO · Web · Social · GMB</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" className="w-full" preserveAspectRatio="none">
          <path d="M0 80V40C240 80 480 20 720 50C960 80 1200 20 1440 50V80H0Z" fill="var(--background)" />
        </svg>
      </div>
    </section>
  );
}

function MetricCard({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-xl bg-white/[0.04] p-3 text-center ring-1 ring-white/[0.06]">
      <p className="text-label text-slate-500">{label}</p>
      <p className="font-display mt-1 text-xl text-white">{value}</p>
      <p className="text-[10px] text-slate-500">{sub}</p>
    </div>
  );
}

function ArrowIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}
