import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: "https://rovanrentcars.com/sitemap.xml", host: "https://rovanrentcars.com" };
}
