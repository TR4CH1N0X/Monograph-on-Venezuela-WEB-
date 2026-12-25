import type { Metadata } from "next";
import Link from "next/link";
import CTAButton from "@/components/CTAButton";
import { getAllVolumes } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale === "en" ? "en" : "es";
  return buildMetadata({
    title: loc === "en" ? "Executive Travel Dossiers" : "Guías y Dosieres Ejecutivos",
    description:
      "Fichas resumidas de lectura ejecutiva (<30s) con coordenadas, lugares mapeables y materialidad para las 24 entidades de Venezuela.",
    path: `/${loc}/guias`,
    locale: loc,
  });
}

export default async function GuiasPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale === "en" ? "en" : "es";
  const isEn = loc === "en";
  const volumes = getAllVolumes();

  return (
    <section className="mx-auto max-w-[1200px] px-6 py-16">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[var(--line)] pb-8">
        <div className="max-w-[700px]">
          <p className="font-mono-label text-[12px] uppercase tracking-[0.2em] text-[var(--accent-text)]">
            {isEn ? "Executive Reference Table" : "Tabla Ejecutiva (<30s)"}
          </p>
          <h1 className="font-serif-display mt-3 text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-tight">
            {isEn ? "72-Volume Field Directory" : "Directorio de Campo · 72 Volúmenes"}
          </h1>
        </div>
        <CTAButton href={`/${loc}/reservar`} variant="primaryDark">
          {isEn ? "Request full dossier" : "Solicitar dosier completo"}
        </CTAButton>
      </div>

      <div className="mt-8 overflow-x-auto border border-[var(--line)] bg-white">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--line)] bg-[var(--surface)] font-mono-label text-[11px] uppercase tracking-[0.12em]">
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">{isEn ? "Entity" : "Entidad"}</th>
              <th className="px-4 py-3">{isEn ? "Volume / Zone" : "Volumen / Zona"}</th>
              <th className="px-4 py-3">{isEn ? "Coordinates" : "Coordenadas"}</th>
              <th className="px-4 py-3">{isEn ? "Landmarks" : "Lugares clave"}</th>
            </tr>
          </thead>
          <tbody>
            {volumes.map((v) => (
              <tr key={v.slug} className="border-b border-[var(--line)] last:border-b-0">
                <td className="px-4 py-3 font-mono text-xs text-[var(--muted)]">
                  {String(v.order).padStart(2, "0")}
                </td>
                <td className="px-4 py-3 font-medium">{v.estado}</td>
                <td className="px-4 py-3">
                  <Link
                    href={`/${loc}/volumes/${v.estadoSlug}/vol-${v.vol}`}
                    className="font-semibold text-[var(--ink)] underline-offset-4 hover:underline"
                  >
                    Vol {v.vol}: {v.zona}
                  </Link>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-[var(--muted)]">{v.coordenadas}</td>
                <td className="px-4 py-3 text-[var(--muted)]">
                  {v.lugares.slice(0, 3).join(" · ")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
