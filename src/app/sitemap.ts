import type { MetadataRoute } from "next";
import { siteConfig, topicPages } from "@/config/site";

// No lastModified: a build timestamp would claim every page changed on every deploy.
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...topicPages.map(({ href }) => href)].map((path) => ({
    url: new URL(path, siteConfig.url).href,
  }));
}
