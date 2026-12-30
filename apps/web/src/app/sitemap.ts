import type { MetadataRoute } from "next";
import { mainNav } from "@/content/navigation";
import { siteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...mainNav.map((item) => item.href)].map((path) => ({ url: new URL(path, siteUrl).href }));
}
