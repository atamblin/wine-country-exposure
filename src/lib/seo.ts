import type { Metadata } from "next";
import { site } from "@/lib/site";

const base = site.url.replace(/\/$/, "");

// A page that sets its own openGraph no longer inherits app/opengraph-image.tsx, so point at it.
const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.name}: real estate photography, video, and 3D for Sonoma County`,
};

type ShareImage = { url: string; width: number; height: number; alt: string };

/**
 * Link-preview titles for a page (iMessage, Facebook, LinkedIn, Slack, X). Without this, a page
 * inherits the homepage's preview title from the root layout.
 */
export function shareMetadata(title: string, description: string, path: string, image: ShareImage = shareImage): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  return {
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

/** Breadcrumb trail for Google, starting at the homepage. `path` is site-relative, e.g. "/faq". */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  const items = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? base : `${base}${item.path}`,
    })),
  };
}
