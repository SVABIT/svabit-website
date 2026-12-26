import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/products",
    "/products/digital-marketing",
    "/products/digital-marketing/platform",
    "/products/digital-marketing/platform/paid-advertising",
    "/products/digital-marketing/platform/automation",
    "/products/digital-marketing/platform/analytics",
    "/products/digital-marketing/solutions/agencies",
    "/products/digital-marketing/resources",
    "/products/digital-marketing/early-access",
    "/products/communiq",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${SITE_CONFIG.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/products") ? 0.8 : 0.6,
  }));
}
