import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/academy/dashboard", "/academy/learn"] }],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
