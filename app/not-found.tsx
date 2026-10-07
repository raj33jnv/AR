import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="hero-offset mesh-bg relative flex min-h-[70vh] items-center overflow-hidden">
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute -right-20 top-0 h-72 w-72 rounded-full bg-accent/15 blur-[90px]" />

      <div className="relative mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <Image
          src="/brand/logo-mark-dark.png"
          alt=""
          aria-hidden
          width={110}
          height={104}
          className="mx-auto mb-8 opacity-90"
        />
        <p className="font-display text-7xl font-extrabold tracking-tight text-white sm:text-8xl">
          4<span className="text-accent-light">0</span>4
        </p>
        <h1 className="font-display mt-4 text-2xl font-bold text-white sm:text-3xl">
          This page galloped away
        </h1>
        <p className="text-lead mx-auto mt-4 max-w-md text-slate-300">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you
          back on track.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="btn-primary">
            Back to Home
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <Link href="/services" className="btn-secondary">
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
