import Link from "next/link";
import Hero from "./Hero";
import ChapterCard from "./ChapterCard";
import CTAButton from "./CTAButton";
import QuoteBlock from "./QuoteBlock";
import { getAllVolumes, getUniqueEntities } from "@/lib/content";

/** Shared bilingual landing component for / and /[locale] routes. */
export default function LandingView({ locale = "es" }: { locale?: "es" | "en" }) {
  const isEn = locale === "en";
  const allVolumes = getAllVolumes();
  const entities = getUniqueEntities();

  // Featured curated selection across the collection (Caracas I-III + Zulia I + La Guaira I + Coro I)
  const featuredSlugs = [
    "caracas-vol-1-centro-historico",
    "caracas-vol-2-este-chacao-altamira",
    "caracas-vol-3-las-mercedes-el-hatillo",
    "la-guaira-vol-1-la-guaira",
    "falcon-vol-1-coro",
    "zulia-vol-1-maracaibo",
  ];
  const featuredVolumes = featuredSlugs
    .map((slug) => allVolumes.find((v) => v.slug === slug))
    .filter((v): v is NonNullable<typeof v> => Boolean(v));

  return (
    <>
      <Hero
        eyebrow={
          isEn
            ? "Venezuela Interiores · 72-Volume Monograph Series"
            : "Venezuela Interiores · Serie Monográfica de 72 Volúmenes"
        }
        title={isEn ? "History walked in person." : "Historia que se camina."}
        subtitle={
          isEn
            ? "Editorial monographs across 24 Venezuelan entities for travelers seeking colonial heritage, modern architecture and private cultural itineraries. Executive brief in under 30 seconds."
            : "Monografías editoriales de las 24 entidades de Venezuela para viajeros que buscan patrimonio arquitectónico, interiores de colección y rutas históricas privadas. Síntesis ejecutiva en menos de 30 segundos."
        }
        primary={{
          label: isEn ? "Explore 72 volumes" : "Explorar 72 volúmenes",
          href: `/${locale}/volumes`,
        }}
        secondary={{
          label: isEn ? "Caracas 4 Chapters" : "Caracas · 4 Capítulos",
          href: `/${locale}/capitulos`,
        }}
        stats={[
          { value: "24", label: isEn ? "Federal entities" : "Entidades federales" },
          { value: "72", label: isEn ? "Verified MDX volumes" : "Volúmenes MDX verificados" },
          { value: "< 30s", label: isEn ? "Executive value scan" : "Lectura ejecutiva" },
        ]}
      />

      {/* FEATURED VOLUMES */}
      <section aria-labelledby="featured-heading" className="mx-auto max-w-[1280px] px-6 py-20">
        <p className="font-mono-label text-[12px] uppercase tracking-[0.2em] text-[var(--accent-text)]">
          {isEn ? "Curated Selection · Vol I–III & Heritage Capitals" : "Selección Curada · Capitales y Patrimonios"}
        </p>
        <h2
          id="featured-heading"
          className="font-serif-display mt-3 text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-[var(--ink)]"
        >
          {isEn ? "Six foundational monographs to start." : "Seis volúmenes para comenzar el recorrido."}
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredVolumes.map((vol) => (
            <ChapterCard
              key={vol.slug}
              href={`/${locale}/volumes/${vol.estadoSlug}/vol-${vol.vol}`}
              title={vol.title}
              kicker={`${vol.estado} · Vol ${vol.vol}`}
              excerpt={vol.excerpt}
              image={vol.hero}
              alt={`${vol.title} — ${vol.zona}`}
              coordinates={vol.coordenadas}
              validationStatus={vol.validationStatus}
              ctaLabel={isEn ? "Read volume" : "Leer volumen"}
            />
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <CTAButton
            href={`/${locale}/reservar`}
            variant="primaryDark"
            umamiEvent="landing_cta_reservar"
          >
            {isEn ? "Book private route" : "Reservar experiencia privada"}
          </CTAButton>
          <CTAButton href={`/${locale}/rutas`} variant="secondary">
            {isEn ? "View curated routes" : "Ver rutas históricas"}
          </CTAButton>
        </div>
      </section>

      <QuoteBlock
        quote={
          isEn
            ? "Caracas and Venezuela are not understood from a viewpoint alone. They are read by walking historic squares, studying stone courtyards and entering living interiors."
            : "Caracas y Venezuela no se entienden desde un mirador. Se leen caminando sus centros fundacionales, tocando la piedra de sus patios y escuchando sus interiores."
        }
        cite="Monograph on Venezuela — Venezuela Interiores"
      />

      {/* COMPACT 24-ENTITY INDEX BRIDGE */}
      <section aria-labelledby="biblia-heading" className="border-t border-[var(--line)] bg-[var(--surface)] px-6 py-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[680px]">
              <p className="font-mono-label text-[12px] uppercase tracking-[0.2em] text-[var(--accent-text)]">
                {isEn ? "Master Index · Bible 72" : "Índice Maestro · Biblia 72"}
              </p>
              <h2
                id="biblia-heading"
                className="font-serif-display mt-3 text-[clamp(1.85rem,3.5vw,2.75rem)] font-semibold leading-tight text-[var(--ink)]"
              >
                {isEn
                  ? "Caracas first, followed alphabetically across all 24 entities."
                  : "Caracas como puerta fundacional, seguida en orden alfabético."}
              </h2>
            </div>
            <CTAButton href={`/${locale}/volumes`} variant="primaryDark">
              {isEn ? "Open full 72 index" : "Abrir índice completo (72)"}
            </CTAButton>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {entities.map((ent, idx) => (
              <li key={ent.estadoSlug}>
                <Link
                  href={`/${locale}/volumes/${ent.estadoSlug}/vol-1`}
                  className="block border border-[var(--line)] bg-white p-4 no-underline transition hover:border-[var(--ink)]"
                >
                  <span className="font-mono-label block text-[10px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
                    {String(idx + 1).padStart(2, "0")} · 3 Vols
                  </span>
                  <span className="font-serif-display mt-1 block text-xl font-semibold text-[var(--ink)]">
                    {ent.estado}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
