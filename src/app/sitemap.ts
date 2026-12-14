import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return [
    { url: base, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    {
      url: `${base}/publications`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { url: `${base}/research`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/projects`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
  ];
}
