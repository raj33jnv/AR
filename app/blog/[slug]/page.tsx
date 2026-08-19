import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/SectionHeading";
import MarkdownContent from "@/components/MarkdownContent";
import CTABanner from "@/components/CTABanner";
import { getAllSlugs, getPostBySlug } from "@/lib/blog";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <PageHeader eyebrow={post.category} title={post.title} description={post.description} />

      <article className="pb-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="-mt-4 mb-8 flex items-center gap-4 text-sm text-muted">
            <Breadcrumb light items={[{ label: "Blog", href: "/blog" }, { label: post.category }]} />
            <span>·</span>
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-IN", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>

          <div className="gradient-border rounded-2xl p-6 sm:p-10">
            <MarkdownContent content={post.content} />
          </div>

          <div className="mt-10">
            <Link href="/blog" className="btn-outline">
              ← Back to Blog
            </Link>
          </div>
        </div>
      </article>

      <CTABanner />
    </>
  );
}
