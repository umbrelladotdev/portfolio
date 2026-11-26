import type { MetadataRoute } from "next";
import { publishedProjects } from "@/content/projects";
import { publishedPosts } from "@/content/posts";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages = ["", "/travaux", "/a-propos", "/parcours", "/distinctions", "/notes", "/contact"].map(
    (path) => ({
      url: `${site.url}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    }),
  );

  const projects = publishedProjects.map((p) => ({
    url: `${site.url}/travaux/${p.slug}`,
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: 0.8,
  }));

  const posts = publishedPosts.map((p) => ({
    url: `${site.url}/notes/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...pages, ...projects, ...posts];
}
