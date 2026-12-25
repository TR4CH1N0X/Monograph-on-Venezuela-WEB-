import { notFound, redirect } from "next/navigation";
import { getAllVolumes, getVolumeBySlug } from "@/lib/content";

const LEGACY_ALIASES: Record<string, string> = {
  "caracas-centro-historico": "/volumes/caracas/vol-1",
  "la-guaira": "/volumes/la-guaira/vol-1",
  canaima: "/volumes/bolivar/vol-3",
};

export function generateStaticParams() {
  const volumes = getAllVolumes();
  const aliasSlugs = Object.keys(LEGACY_ALIASES);
  const volumeSlugs = volumes.map((v) => v.slug);
  const uniqueSlugs = Array.from(new Set([...aliasSlugs, ...volumeSlugs]));
  return uniqueSlugs.flatMap((slug) => [
    { locale: "es", slug },
    { locale: "en", slug },
  ]);
}

export default async function LegacySlugRedirect({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const loc = locale === "en" ? "en" : "es";

  const aliasTarget = LEGACY_ALIASES[slug];
  if (aliasTarget) {
    redirect(`/${loc}${aliasTarget}`);
  }

  const volume = getVolumeBySlug(slug);
  if (volume) {
    redirect(`/${loc}/volumes/${volume.estadoSlug}/vol-${volume.vol}`);
  }

  notFound();
}
