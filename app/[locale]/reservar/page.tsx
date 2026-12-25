import type { Metadata } from "next";
import ReservationForm from "@/components/ReservationForm";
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
    title: loc === "en" ? "Reserve Private Cultural Route" : "Reservar Experiencia Privada",
    description:
      "Solicita tu dosier turístico e itinerario histórico privado basado en cualquiera de los 72 volúmenes de Venezuela Interiores.",
    path: `/${loc}/reservar`,
    locale: loc,
  });
}

export default async function ReservarPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ vol?: string }>;
}) {
  const { locale } = await params;
  const { vol } = await searchParams;
  const loc = locale === "en" ? "en" : "es";
  const isEn = loc === "en";
  const volumes = getAllVolumes().map((v) => ({
    slug: v.slug,
    title: v.title,
    estado: v.estado,
  }));

  return (
    <section className="mx-auto max-w-[960px] px-6 py-16">
      <p className="font-mono-label text-[12px] uppercase tracking-[0.2em] text-[var(--accent-text)]">
        {isEn ? "Private Travel Concierge" : "Concierge de Turismo Histórico"}
      </p>
      <h1 className="font-serif-display mt-3 text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-tight">
        {isEn ? "Turn your reading into a curated journey" : "Convierte la lectura en itinerario privado"}
      </h1>
      <p className="mt-4 max-w-[680px] text-lg text-[var(--muted)]">
        {isEn
          ? "Select any of the 72 volumes and your travel profile. Requests route through our n8n & Mautic pipeline."
          : "Selecciona cualquiera de los 72 volúmenes de Venezuela Interiores y tu perfil de viaje para recibir la ruta histórica y ficha de acceso curado."}
      </p>

      <div className="mt-10">
        <ReservationForm volumes={volumes} defaultVolume={vol} locale={loc} />
      </div>
    </section>
  );
}
