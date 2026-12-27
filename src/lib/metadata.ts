import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

/** Full title (brand included), canonical, and share-card metadata for one page. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: "en_US",
      title,
      description,
      url: path,
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: "Keepfire: Stop losing jobs you should have won.",
        },
      ],
    },
    twitter: { card: "summary_large_image" },
  };
}
