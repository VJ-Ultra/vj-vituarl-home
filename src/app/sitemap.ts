import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";
import { BAI } from "@/content/huong-dan";
import { VI_DU } from "@/content/vi-du";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/tai-ve`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/tra-cuu-license`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/huong-dan`, changeFrequency: "monthly", priority: 0.8 },
    ...BAI.map((b) => ({ url: `${SITE_URL}/huong-dan/${b.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: `${SITE_URL}/vi-du`, changeFrequency: "monthly", priority: 0.8 },
    ...VI_DU.map((v) => ({ url: `${SITE_URL}/vi-du/${v.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
