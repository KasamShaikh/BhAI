import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { topics } from "@/lib/content/topics";
import { paths } from "@/lib/content/paths";
import { projects } from "@/lib/content/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/learn/",
    "/ask/",
    "/build/",
    "/grow/",
    "/about/",
    "/paths/",
    "/contact/",
    ...topics.map((t) => `/learn/${t.slug}/`),
    ...paths.map((p) => `/paths/${p.slug}/`),
    ...projects.map((p) => `/build/${p.slug}/`),
  ];
  return routes.map((route) => ({ url: `${SITE_URL}${route}` }));
}
