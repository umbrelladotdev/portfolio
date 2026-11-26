import type { Metadata } from "next";
import { site } from "@/content/site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
  noindex?: boolean;
};

export function pageMeta({
  title,
  description,
  path,
  type = "website",
  noindex = false,
}: PageMeta): Metadata {
  const url = `${site.url}${path}`;
  const ogTitle = title.includes(site.brand) ? title : `${title} — ${site.brand}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      type,
      url,
      title: ogTitle,
      description,
      siteName: site.brand,
      locale: "fr_FR",
      images: [{ url: `${site.url}/og`, width: 1200, height: 630, alt: ogTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [`${site.url}/og`],
    },
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    alternateName: site.brand,
    jobTitle: site.role,
    email: `mailto:${site.email}`,
    telephone: site.phone,
    url: site.url,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Conakry",
      addressCountry: "GN",
    },
    sameAs: [site.github, site.linkedin],
    knowsAbout: [
      "Frontend architecture",
      "React",
      "Next.js",
      "Django",
      "TypeScript",
      "Web performance",
    ],
    worksFor: { "@type": "Organization", name: "Nimba Solution" },
  };
}

export function creativeWorkJsonLd(input: {
  title: string;
  description: string;
  slug: string;
  year: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: input.title,
    description: input.description,
    url: `${site.url}/travaux/${input.slug}`,
    dateCreated: input.year,
    author: { "@type": "Person", name: site.name, url: site.url },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}
