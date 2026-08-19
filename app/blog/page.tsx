import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/SectionHeading";
import CTABanner from "@/components/CTABanner";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "SEO tips, social media guides, and digital marketing insights for Indian businesses from AR Business Solutions.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <PageHeader
        eyebrow="Insights"
        title="Blog & Resources"
        description="Practical digital marketing tips and guides to help your local business grow online."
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
                <div className="flex h-32 items-end bg-gradient-to-br from-primary to-primary-light p-5">
                  <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold text-accent-light">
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
