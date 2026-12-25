import type { Metadata } from "next";
import Link from "next/link";
import CTAButton from "@/components/CTAButton";
import { Badge } from "@/components/ui/badge";
import { getAllRoutes, getVolumeBySlug } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale === "en" ? "en" : "es";
  return buildMetadata({
    title: loc === "en" ? "Curated Historical Routes in Venezuela" : "Rutas Históricas de Venezuela",
    description:
      "Itinerarios culturales curados que conectan los 72 volúmenes de Venezuela Interiores: Caracas patrimonial, Caribe colonial UNESCO y Andes–Canaima.",
    path: `/${loc}/rutas`,
    locale: loc,
  });
}

export default async function RutasPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale === "en" ? "en" : "es";
  const isEn = loc === "en";
  const routes = getAllRoutes();

  return (
    <section className="mx-auto max-w-[1200px] px-6 py-16">
      <p className="font-mono-label text-[12px] uppercase tracking-[0.2em] text-[var(--accent-text)]">
        {isEn ? "Curated Itineraries" : "Itinerarios Históricos"}
      </p>
      <h1 className="font-serif-display mt-3 text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-tight">
        {isEn ? "Routes turning reading into travel" : "Rutas que convierten la lectura en viaje"}
      </h1>
      <p className="mt-4 max-w-[700px] text-lg text-[var(--muted)]">
        {isEn
          ? "Each route links verified MDX monographs across regions with architectural pacing, historical context and private concierge booking."
          : "Cada ruta enlaza volúmenes verificados por región, materialidad arquitectónica y ritmo curado para viajeros ejecutivos, académicos y coleccionistas."}
      </p>

      <div className="mt-12 space-y-8">
        {routes.map((route) => {
          const linkedVolumes = route.volumes
            .map((slug) => getVolumeBySlug(slug))
            .filter((v): v is NonNullable<typeof v> => Boolean(v));

          return (
            <article
              key={route.slug}
              className="border border-[var(--line)] bg-white p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Badge variant="default">{route.duration}</Badge>
                <span className="font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                  {route.audience}
                </span>
              </div>

              <h2 className="font-serif-display mt-4 text-3xl font-semibold text-[var(--ink)]">
                {route.title}
              </h2>
              <p className="mt-3 text-lg text-[var(--muted)]">{route.excerpt}</p>
              <p className="mt-4 text-base leading-relaxed text-[var(--ink)]">{route.body}</p>

              <div className="mt-6 border-t border-[var(--line)] pt-5">
                <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--accent-text)]">
                  {isEn ? "Volumes included" : "Volúmenes incluidos"}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {linkedVolumes.map((vol) => (
                    <Link
                      key={vol.slug}
                      href={`/${loc}/volumes/${vol.estadoSlug}/vol-${vol.vol}`}
                      className="rounded-[6px] border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs text-[var(--ink)] no-underline hover:border-[var(--ink)]"
                    >
                      {vol.estado} · Vol {vol.vol} ({vol.zona})
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-4">
                <CTAButton
                  href={`/${loc}/reservar?vol=${encodeURIComponent(linkedVolumes[0]?.slug ?? "")}`}
                  variant="primaryDark"
                >
                  {isEn ? "Book this itinerary" : "Reservar este itinerario"}
                </CTAButton>
                <CTAButton href={`/${loc}/volumes`} variant="secondary">
                  {isEn ? "Explore all 72 volumes" : "Explorar 72 volúmenes"}
                </CTAButton>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
