import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/SectionHeading";
import MarkdownContent from "@/components/MarkdownContent";
import CTABanner from "@/components/CTABanner";
import { JsonLd } from "@/components/JsonLd";
import { getAllSlugs, getPostBySlug } from "@/lib/blog";
import { getBlogPostingSchema, getBreadcrumbSchema, pageMetadata } from "@/lib/seo";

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
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${slug}`,
    ogType: "article",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd
        data={[
          getBlogPostingSchema(post),
          getBreadcrumbSchema([
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${slug}` },
          ]),
        ]}
      />
      <PageHeader eyebrow={post.category} title={post.title} description={post.description} />

      <article className="pb-16 pt-10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Blog", href: "/blog" }, { label: post.category }]} />
          <div className="-mt-4 mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-IN", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span aria-hidden>·</span>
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
