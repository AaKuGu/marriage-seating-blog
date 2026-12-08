import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://seatingchart.example";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/guides",
    "/free-template",
    "/about",
    "/contact",
    "/privacy-policy",
  ];
  const staticPages = pages.map((page) => ({
    url: `${siteUrl}${page}`,
    lastModified: new Date(),
  }));
  const guidePages = getAllPosts().map((post) => ({
    url: `${siteUrl}/guides/${post.slug}`,
    lastModified: new Date(`${post.date}T12:00:00`),
  }));

  return [...staticPages, ...guidePages];
}
