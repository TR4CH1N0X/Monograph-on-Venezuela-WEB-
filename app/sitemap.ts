import type { MetadataRoute } from "next";
import { getAllVolumes } from "@/lib/content";
import { SITE_URL } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const volumes = getAllVolumes();
  const staticPaths = [
    "/",
    "/es",
    "/en",
    "/es/capitulos",
    "/en/capitulos",
    "/es/volumes",
    "/en/volumes",
    "/es/rutas",
    "/en/rutas",
    "/es/blog",
    "/en/blog",
    "/es/reservar",
    "/en/reservar",
    "/es/guias",
    "/en/guias",
  ];

  const volumePaths = volumes.flatMap((v) => [
    `/es/volumes/${v.estadoSlug}/vol-${v.vol}`,
    `/en/volumes/${v.estadoSlug}/vol-${v.vol}`,
  ]);

  const now = new Date();
  return [...staticPaths, ...volumePaths].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: route === "/" || route === "/es" ? 1 : 0.8,
  }));
}
