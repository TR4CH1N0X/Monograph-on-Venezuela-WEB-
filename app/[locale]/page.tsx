import type { Metadata } from "next";
import LandingView from "@/components/LandingView";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale === "en" ? "en" : "es";
  return buildMetadata({
    title:
      loc === "en"
        ? "Venezuela Interiores — Historical Architecture & Curated Heritage Travel"
        : "Venezuela Interiores — Monografía Histórica y Turismo Cultural",
    description:
      loc === "en"
        ? "72-volume editorial monograph on Venezuelan heritage architecture, verified landmarks and private historical itineraries."
        : "Colección monográfica de 72 volúmenes sobre turismo histórico, arquitectura e interiores patrimoniales en Venezuela.",
    path: `/${loc}`,
    locale: loc,
  });
}

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale === "en" ? "en" : "es";
  return <LandingView locale={loc} />;
}
