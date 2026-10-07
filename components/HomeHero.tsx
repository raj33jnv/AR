"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CONTACT } from "@/lib/constants";
import { ArrowRightIcon, PhoneIcon, CheckIcon, StarIcon } from "@/components/icons";

const SERVICE_CHIPS = ["Website", "Google Ranking", "Google Maps", "Social Media", "GST & ITR", "CA Services"];

export default function HomeHero() {
  const reduceMotion = useReducedMotion();
  const fadeUp = (delay = 0) =>
    reduceMotion
      ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, y: 32 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] as const },
        };

  return (
    <section className="hero-offset mesh-bg noise-overlay relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern" />
      <div className="animate-pulse-glow absolute -left-32 top-20 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-[130px]" />
      <div
        className="animate-pulse-glow absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-accent-light/10 blur-[110px]"
        style={{ animationDelay: "2s" }}
      />

      {/* Faint brand watermark */}
      <Image
        src="/brand/logo-mark-dark.png"
        alt=""
        aria-hidden
        width={560}
        height={527}
        className="pointer-events-none absolute -right-24 top-1/2 hidden -translate-y-1/2 opacity-[0.04] xl:block"
      />

      <div className="pointer-events-none absolute right-[8%] top-[18%] hidden h-64 w-64 rounded-full border border-white/[0.06] lg:block hero-ring" />
      <div
        className="pointer-events-none absolute right-[10%] top-[21%] hidden h-48 w-48 rounded-full border border-accent/20 lg:block hero-ring"
        style={{ animationDirection: "reverse", animationDuration: "18s" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 sm:pb-28 sm:pt-20 lg:px-8 lg:pb-32">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-16">
          <motion.div {...fadeUp(0)}>
            <div className="eyebrow eyebrow-light mb-7">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-light opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-light" />
              </span>
              For Shops, Clinics, Brands &amp; Startups
            </div>

            <h1 className="text-display-xl text-white">
              <span className="text-shimmer inline-block">More Customers</span> Online.
              <br />
              Zero Paperwork Stress.
            </h1>

            <motion.p className="text-lead mt-6 max-w-xl text-slate-300" {...fadeUp(0.2)}>
              AshvaGrow brings your business online — website, Google, Instagram — and
              also files your GST and ITR on time. One team, one phone number,
              everything handled.
            </motion.p>

            <div className="mt-6 flex flex-wrap gap-2">
              {SERVICE_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-slate-300 backdrop-blur-sm"
                >
                  {chip}
                </span>
              ))}
            </div>

            <motion.div className="mt-9 flex flex-wrap gap-4" {...fadeUp(0.35)}>
              <Link href="/contact" className="btn-primary shine px-7 py-4">
                Get a Free Consultation
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a href={CONTACT.phoneHref} className="btn-secondary px-7 py-4">
                <PhoneIcon className="h-4 w-4" />
                {CONTACT.phone}
              </a>
            </motion.div>

            <motion.div
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400"
              {...fadeUp(0.5)}
            >
              <span className="flex items-center gap-1.5">
                <span className="flex gap-0.5 text-accent-secondary">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} className="h-3.5 w-3.5" />
                  ))}
                </span>
                <span className="font-semibold text-slate-300">4.9/5</span> client rating
              </span>
              <span className="hidden h-4 w-px bg-white/15 sm:block" />
              <span>
                Trusted by <span className="font-semibold text-slate-300">50+ businesses</span> across India
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative mx-auto w-full max-w-lg lg:max-w-none"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <div className={reduceMotion ? "" : "animate-float"}>
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-accent/15 blur-2xl" />
                <div className="glass relative overflow-hidden rounded-2xl p-1 shadow-2xl shadow-black/40">
                  <div className="rounded-xl bg-primary-light/90 p-6 sm:p-7">
                    <div className="mb-6 flex items-start justify-between gap-3">
                      <div>
                        <p className="text-label text-slate-400">Growth Dashboard</p>
                        <p className="font-display mt-1 text-xl text-white">Your Business, Growing</p>
                      </div>
                      <span className="rounded-full bg-accent-light/15 px-3 py-1.5 text-xs font-bold text-accent-secondary ring-1 ring-accent-light/25">
                        ↑ 247% YoY
                      </span>
                    </div>

                    <div className="mb-6 grid grid-cols-3 gap-3">
                      <MetricCard label="Rank" value="#1" sub="Google Maps" />
                      <MetricCard label="Visitors" value="12.4K" sub="per month" />
                      <MetricCard label="Enquiries" value="89" sub="this month" />
                    </div>

                    <div className="rounded-xl bg-white/[0.04] p-4 ring-1 ring-white/10">
                      <div className="mb-3 flex h-24 items-end justify-between gap-1.5">
                        {[40, 55, 45, 70, 60, 85, 75, 95, 88, 100].map((h, i) => (
                          <div
                            key={i}
                            className="bar-animate flex-1 rounded-t-md bg-gradient-to-t from-accent to-accent-secondary"
                            style={{
                              height: `${h * 0.85}px`,
                              animationDelay: `${i * 0.08}s`,
                            }}
                          />
                        ))}
                      </div>
                      <p className="text-label text-slate-400">Customers finding you on Google · 10 months</p>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="flex items-center gap-2.5 rounded-xl bg-white/[0.04] p-3 ring-1 ring-white/10">
                        <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
                          <CheckIcon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-white">GST Filed</p>
                          <p className="text-[10px] text-slate-400">On time, every time</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5 rounded-xl bg-white/[0.04] p-3 ring-1 ring-white/10">
                        <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-accent/25 text-accent-secondary">
                          <CheckIcon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-white">ITR Ready</p>
                          <p className="text-[10px] text-slate-400">Checked by experts</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MetricCard({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-xl bg-white/[0.04] p-3 text-center ring-1 ring-white/[0.06]">
      <p className="text-label text-slate-400">{label}</p>
      <p className="font-display mt-1 text-xl text-white">{value}</p>
      <p className="text-[10px] text-slate-400">{sub}</p>
    </div>
  );
}
