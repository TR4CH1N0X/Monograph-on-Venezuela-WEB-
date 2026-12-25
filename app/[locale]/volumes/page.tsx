import type { Metadata } from "next";
import VolumeExplorer from "@/components/VolumeExplorer";
import CTAButton from "@/components/CTAButton";
import { getAllVolumes, getUniqueEntities } from "@/lib/content";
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
        ? "Biblia 72 — Complete Index of 72 Volumes"
        : "Biblia 72 — Índice Maestro de 72 Volúmenes",
    description:
      "Índice completo de los 72 volúmenes MDX de Venezuela Interiores organizados por entidad: Caracas primero y luego de Amazonas a Zulia.",
    path: `/${loc}/volumes`,
    locale: loc,
  });
}

export default async function VolumesIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale === "en" ? "en" : "es";
  const isEn = loc === "en";
  const allVolumes = getAllVolumes();
  const entities = getUniqueEntities().map((e) => e.estado);

  const explorerData = allVolumes.map((v) => ({
    slug: v.slug,
    estadoSlug: v.estadoSlug,
    vol: v.vol,
    title: v.title,
    estado: v.estado,
    zona: v.zona,
    coordenadas: v.coordenadas,
    lugaresCount: v.lugares.length,
    validationStatus: v.validationStatus,
    order: v.order,
  }));

  return (
    <section className="mx-auto max-w-[1280px] px-6 py-16">
      <div className="flex flex-wrap items-end justify-between gap-6 pb-10">
        <div className="max-w-[740px]">
          <p className="font-mono-label text-[12px] uppercase tracking-[0.2em] text-[var(--accent-text)]">
            {isEn ? "Venezuela Interiores · Master Index" : "Venezuela Interiores · Biblia 72"}
          </p>
          <h1 className="font-serif-display mt-3 text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.04]">
            {isEn ? "72 Volumes across 24 Entities" : "72 Volúmenes en 24 Entidades"}
          </h1>
          <p className="mt-4 text-lg text-[var(--muted)]">
            {isEn
              ? "Every MDX volume includes verified real-world coordinates, 5 to 7 mappable landmarks, architectural materials and honest photographic verification status."
              : "Cada archivo MDX reúne coordenadas verificadas, de 5 a 7 lugares mapeables reales, materialidad arquitectónica y estado honesto de registro fotográfico."}
          </p>
        </div>

        <CTAButton href={`/${loc}/reservar`} variant="primaryDark">
          {isEn ? "Plan private route" : "Planificar ruta privada"}
        </CTAButton>
      </div>

      <VolumeExplorer volumes={explorerData} entities={entities} locale={loc} />
    </section>
  );
}
