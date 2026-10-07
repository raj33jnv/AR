import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/SectionHeading";
import CTABanner from "@/components/CTABanner";
import { getAllPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Blog — Simple Marketing & Tax Tips for Business Owners",
  description:
    "Practical guides on Google ranking, Google Business Profile, social media, and websites — written in plain language for busy Indian business owners.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <PageHeader
        eyebrow="Tips & Guides"
        title="Blog & Resources"
        description="Practical tips to grow your business online — written in simple language, for busy business owners."
      />

      <section className="section-padding">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group card-hover gradient-border flex flex-col overflow-hidden"
              >
                <div className="mesh-bg relative flex h-32 items-end p-5">
                  <div className="absolute inset-0 grid-pattern" />
                  <span className="relative rounded-full bg-accent-light/15 px-3 py-1 text-xs font-semibold text-accent-secondary ring-1 ring-accent-light/25">
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="mb-2 text-xs text-muted">{post.readTime}</p>
                  <h2 className="mb-3 text-lg font-bold text-foreground transition-colors group-hover:text-accent">
                    {post.title}
                  </h2>
                  <p className="flex-1 text-sm leading-relaxed text-muted">{post.description}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                    <time className="text-xs text-muted" dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString("en-IN", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </time>
                    <span className="text-sm font-semibold text-accent">Read →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner headline="Need Expert Help?" subtext="Our team implements these strategies for businesses every day. Let's talk about yours." />
    </>
  );
}
