import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://designagent.dev", lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: "https://designagent.dev/compare", lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
  ];
}
