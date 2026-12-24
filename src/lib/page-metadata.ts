import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

// Next replaces (doesn't deep-merge) `openGraph`, `twitter` and `alternates`
// between segments, so an inner page has to restate them in full or it would
// share the homepage's title and canonical URL.
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url: path,
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
