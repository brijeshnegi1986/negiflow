import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// lastModified mirrors each legal page's "Last updated" date — keep them in
// sync. The homepage omits it: a guessed date is worse than none to Google.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: "2026-09-03",
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: "2026-08-24",
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
