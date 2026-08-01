import type { MetadataRoute } from "next";
import { brands, carTypes, fleet } from "./data/fleet";
import { articles, locations } from "./data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://rovanrentcars.com";
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/fleet`, changeFrequency: "daily", priority: .95 },
    { url: `${base}/brands`, changeFrequency: "weekly", priority: .8 },
    { url: `${base}/car-types`, changeFrequency: "weekly", priority: .8 },
    { url: `${base}/about`, changeFrequency: "monthly", priority: .65 },
    { url: `${base}/contact`, changeFrequency: "monthly", priority: .7 },
    { url: `${base}/locations`, changeFrequency: "monthly", priority: .75 },
    { url: `${base}/blog`, changeFrequency: "weekly", priority: .75 },
    ...brands.map((brand) => ({ url: `${base}/brands/${brand.slug}`, changeFrequency: "weekly" as const, priority: .85 })),
    ...carTypes.map((type) => ({ url: `${base}/car-types/${type.slug}`, changeFrequency: "weekly" as const, priority: .85 })),
    ...fleet.map((vehicle) => ({ url: `${base}/fleet/${vehicle.slug}`, changeFrequency: "weekly" as const, priority: .9 })),
    ...locations.map((location) => ({ url: `${base}/locations/${location.slug}`, changeFrequency: "monthly" as const, priority: .8 })),
    ...articles.map((article) => ({ url: `${base}/blog/${article.slug}`, lastModified: article.date, changeFrequency: "monthly" as const, priority: .7 })),
  ];
}
