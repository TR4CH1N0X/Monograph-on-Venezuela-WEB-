import type { Metadata } from "next";
import Link from "next/link";
import CTAButton from "@/components/CTAButton";
import { buildMetadata } from "@/lib/metadata";

const SUPPORTING_ARTICLES = [
  {
    slug: "arquitectura-en-tierra-coro-patrimonio-unesco",
    keyword: "turismo histórico Venezuela",
    title: "Por qué Santa Ana de Coro es clave en el turismo histórico de Venezuela",
    summary:
      "Análisis de las más de 600 edificaciones en bahareque y adobe declaradas Patrimonio Cultural de la Humanidad por la UNESCO en 1993, desde la Casa de las Ventanas de Hierro hasta La Vela.",
    volumeHref: "/es/volumes/falcon/vol-1",
    volumeLabel: "Falcón · Vol I: Coro",
  },
  {
    slug: "caracas-colonial-a-moderna-en-tres-escalas",
    keyword: "Caracas colonial turismo",
    title: "De Libertador a El Hatillo: leer Caracas a través de sus materiales",
    summary:
      "Recorrido de piedra coralina, cal, madera oscura, travertino de Chacao y latón cepillado en Las Mercedes antes de subir a las calles empedradas de 1784 en El Hatillo.",
    volumeHref: "/es/volumes/caracas/vol-1",
    volumeLabel: "Caracas · Vol I: Centro Histórico",
  },
  {
    slug: "la-guaira-casa-guipuzcoana-y-fortificaciones",
    keyword: "La Guaira patrimonio histórico",
    title: "La Guaira: la Casa Guipuzcoana y el sistema defensivo frente al Caribe",
    summary:
      "Cómo el puerto fundado en 1589 protegió el comercio con la metrópoli mediante el Fortín El Vigía, el Castillo de San Carlos y el Polvorín de San Pablo.",
    volumeHref: "/es/volumes/la-guaira/vol-1",
    volumeLabel: "La Guaira · Vol I",
  },
  {
    slug: "angostura-y-canaima-ruta-orinoquia",
    keyword: "Viaje cultural Venezuela",
    title: "De Angostura a Canaima: historia republicana y geología precámbrica",
    summary:
      "Itinerario cultural que enlaza la Casa del Congreso de Angostura (1819) y el Museo Jesús Soto en Ciudad Bolívar con el Kerepakupai Vená y La Gran Sabana.",
    volumeHref: "/es/volumes/bolivar/vol-1",
    volumeLabel: "Bolívar · Vol I: Ciudad Bolívar",
  },
  {
    slug: "puerto-cabello-y-araya-fortalezas-del-caribe",
    keyword: "rutas históricas Venezuela",
    title: "Castillos de sal y mar: la Real Fortaleza de Araya (1622) y Puerto Cabello",
    summary:
      "Arquitectura militar del ingeniero Bautista Antonelli en Araya junto al Casco Histórico de la Calle Los Lanceros y el Fortín Solano (1732).",
    volumeHref: "/es/volumes/sucre/vol-3",
    volumeLabel: "Sucre · Vol III: Araya–Paria",
  },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale === "en" ? "en" : "es";
  return buildMetadata({
    title: loc === "en" ? "Editorial Essays & Heritage Guides" : "Artículos y Ensayos de Patrimonio",
    description:
      "Cinco ensayos de apoyo SEO y AEO sobre turismo histórico, arquitectura colonial y rutas culturales verificadas en Venezuela.",
    path: `/${loc}/blog`,
    locale: loc,
  });
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale === "en" ? "en" : "es";
  const isEn = loc === "en";

  return (
    <section className="mx-auto max-w-[1100px] px-6 py-16">
      <p className="font-mono-label text-[12px] uppercase tracking-[0.2em] text-[var(--accent-text)]">
        {isEn ? "Editorial Essays · AEO/GEO" : "Ensayos de Apoyo · Estrategia AEO/GEO"}
      </p>
      <h1 className="font-serif-display mt-3 text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-tight">
        {isEn ? "Five foundational essays on Venezuelan heritage" : "Cinco lecturas clave de turismo histórico"}
      </h1>
      <p className="mt-4 max-w-[700px] text-lg text-[var(--muted)]">
        {isEn
          ? "Curated editorial briefs built around verified landmarks, architectural provenance and direct internal linking to our 72-volume archive."
          : "Artículos estructurados con citas históricas verificables y enlace interno directo hacia los volúmenes MDX de la colección."}
      </p>

      <div className="mt-12 space-y-6">
        {SUPPORTING_ARTICLES.map((art, index) => (
          <article key={art.slug} className="border border-[var(--line)] bg-white p-6 sm:p-8">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--accent-text)]">
              0{index + 1} · Keyword: {art.keyword}
            </p>
            <h2 className="font-serif-display mt-2 text-2xl font-semibold text-[var(--ink)]">
              {art.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">{art.summary}</p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <Link
                href={loc === "en" ? art.volumeHref.replace(/^\/es/, "/en") : art.volumeHref}
                className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink)] underline-offset-4 hover:underline"
              >
                {isEn ? "Read volume:" : "Ir al volumen:"} {art.volumeLabel} →
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap gap-4">
        <CTAButton href={`/${loc}/reservar`} variant="primaryDark">
          {isEn ? "Plan private itinerary" : "Planificar ruta privada"}
        </CTAButton>
        <CTAButton href={`/${loc}/volumes`} variant="secondary">
          {isEn ? "Browse 72 volumes" : "Explorar 72 volúmenes"}
        </CTAButton>
      </div>
    </section>
  );
}
