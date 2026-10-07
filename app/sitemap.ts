import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
import { getAllSlugs } from "@/lib/blog";
import { CASE_STUDIES } from "@/lib/portfolio-data";

const SERVICE_SLUGS = [
  "seo",
  "website-development",
  "social-media",
  "google-business",
  "digital-marketing",
  "itr-filing",
  "gst-registration",
  "ca-compliance",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE.url;

  const staticPages = [
    "",
    "/about",
    "/contact",
    "/pricing",
    "/portfolio",
    "/blog",
    "/services",
    "/privacy-policy",
    "/terms",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const servicePages = SERVICE_SLUGS.map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogPages = getAllSlugs().map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const portfolioPages = CASE_STUDIES.map((cs) => ({
    url: `${baseUrl}/portfolio/${cs.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...servicePages, ...blogPages, ...portfolioPages];
}
