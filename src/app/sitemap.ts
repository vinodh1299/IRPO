import type { MetadataRoute } from "next";
import { activities } from "@/lib/data";
import { siteUrl } from "@/lib/site";

// Public pages only. The app subdomain (member area, case dashboard, admin) stays out.
const pages: [path: string, priority: number, freq: "weekly" | "monthly" | "yearly"][] = [
  ["/", 1, "weekly"],
  ["/report", 0.9, "monthly"],
  ["/membership", 0.9, "monthly"],
  ["/membership/apply", 0.7, "monthly"],
  ["/membership/verify", 0.5, "yearly"],
  ["/about", 0.8, "monthly"],
  ["/leadership", 0.7, "monthly"],
  ["/structure", 0.6, "monthly"],
  ["/activities", 0.8, "monthly"],
  ["/news", 0.8, "weekly"],
  ["/events", 0.7, "weekly"],
  ["/gallery", 0.5, "weekly"],
  ["/documents", 0.5, "monthly"],
  ["/legal-support", 0.8, "monthly"],
  ["/join", 0.7, "monthly"],
  ["/donate", 0.7, "monthly"],
  ["/contact", 0.6, "yearly"],
  ...(["privacy", "terms", "donation-policy", "refund-policy", "complaint-disclaimer", "cookies"] as const).map(
    (s) => [`/legal/${s}`, 0.3, "yearly"] as [string, number, "yearly"],
  ),
  ...activities.map((a) => [`/activities/${a.slug}`, 0.6, "monthly"] as [string, number, "monthly"]),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(([path, priority, changeFrequency]) => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
    changeFrequency,
    priority,
  }));
}
