import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Timeline from "@/components/Timeline";
import QuoteBlock from "@/components/QuoteBlock";
import CTAButton from "@/components/CTAButton";
import { Badge } from "@/components/ui/badge";
import {
  getAllVolumes,
  getVolumeByEntityAndVol,
  getVolumesByEntity,
} from "@/lib/content";
import { buildMetadata, jsonLdFaq, jsonLdForVolume } from "@/lib/metadata";

export function generateStaticParams() {
  const volumes = getAllVolumes();
  return volumes.flatMap((v) => [
    { locale: "es", estado: v.estadoSlug, vol: `vol-${v.vol}` },
    { locale: "en", estado: v.estadoSlug, vol: `vol-${v.vol}` },
  ]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; estado: string; vol: string }>;
}): Promise<Metadata> {
  const { locale, estado, vol } = await params;
  const loc = locale === "en" ? "en" : "es";
  const volume = getVolumeByEntityAndVol(estado, vol);
  if (!volume) return {};
  return buildMetadata({
    title: volume.title,
    description: volume.excerpt.slice(0, 160),
    path: `/${loc}/volumes/${volume.estadoSlug}/vol-${volume.vol}`,
    image: volume.hero,
    locale: loc,
  });
}

export default async function VolumeDetailPage({
  params,
}: {
  params: Promise<{ locale: string; estado: string; vol: string }>;
}) {
  const { locale, estado, vol } = await params;
  const loc = locale === "en" ? "en" : "es";
  const isEn = loc === "en";
  const volume = getVolumeByEntityAndVol(estado, vol);
  if (!volume) notFound();

  const siblingVolumes = getVolumesByEntity(volume.estadoSlug);
  const nextVolume =
    siblingVolumes.find((v) => v.vol === volume.vol + 1) ?? siblingVolumes[0];

  const hasHeroPhoto = Boolean(volume.hero && volume.hero !== "a validar");
  const gridSlots = [0, 1, 2].map((idx) => volume.fotos[idx] ?? "a validar");

  const ldArticle = jsonLdForVolume(volume, loc);
  const ldFaq = jsonLdFaq(volume.faq);

  return (
    <article className="mx-auto max-w-[1200px] px-6 py-12 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ldArticle) }}
      />
      {ldFaq ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ldFaq) }}
        />
      ) : null}

      {/* Breadcrumb + Validation Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
        <nav aria-label="Breadcrumb" className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
          <Link href={`/${loc}`} className="hover:text-[var(--ink)]">
            {isEn ? "Home" : "Inicio"}
          </Link>{" "}
          /{" "}
          <Link href={`/${loc}/volumes`} className="hover:text-[var(--ink)]">
            {isEn ? "72 Volumes" : "72 Volúmenes"}
          </Link>{" "}
          / <span className="text-[var(--ink)]">{volume.estado} · Vol {volume.vol}</span>
        </nav>

        <Badge variant={volume.validationStatus === "verificado" ? "default" : "outline"}>
          {volume.validationStatus === "verificado"
            ? isEn ? "Verified edition" : "Edición verificada"
            : isEn ? "Landmarks verified · Photos pending" : "Lugares verificados · Fotos a validar"}
        </Badge>
      </div>

      {/* Header */}
      <header className="mt-8">
        <p className="font-mono-label text-[12px] uppercase tracking-[0.18em] text-[var(--accent-text)]">
          {volume.estado} · Vol {volume.vol} · {volume.coordenadas}
        </p>
        <h1 className="font-serif-display mt-3 text-[clamp(2.4rem,5.5vw,4.25rem)] font-bold leading-[1.03]">
          {volume.zona}
        </h1>
        <p className="mt-4 max-w-[780px] text-xl leading-relaxed text-[var(--muted)]">
          {volume.excerpt}
        </p>
      </header>

      {/* Hero image (full-bleed 3:2, priority) or honest archival plate */}
      <div className="relative my-10 aspect-[3/2] w-full overflow-hidden border border-[var(--line)] bg-[var(--surface)]">
        {hasHeroPhoto ? (
          <Image
            src={volume.hero}
            alt={`${volume.title} — lámina principal`}
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1200px"
            className="object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={`${volume.title} — fotografía principal pendiente de validación`}
            className="flex h-full w-full flex-col justify-between bg-[linear-gradient(135deg,#EFE9DF_0%,#FAF7F2_100%)] p-8 sm:p-12"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="outline">Lámina Hero · Fotografía a validar</Badge>
              <span className="font-mono-label text-xs text-[var(--muted)]">
                {volume.coordenadas}
              </span>
            </div>
            <div className="border-l-2 border-[var(--accent)] pl-6">
              <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[var(--accent-text)]">
                {volume.estado} · Vol {volume.vol}
              </p>
              <p className="font-serif-display mt-2 text-[clamp(2rem,4vw,3.25rem)] italic leading-tight text-[var(--ink)]">
                {volume.zona}
              </p>
            </div>
            <p className="font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
              Materiales: {volume.materiales.join(" · ")}
            </p>
          </div>
        )}
      </div>

      {/* 2-Speed Grid: Audit Body (left) + Executive <30s Sidebar (right) */}
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <section aria-labelledby="audit-context">
            <h2
              id="audit-context"
              className="font-serif-display text-3xl font-semibold text-[var(--ink)]"
            >
              {isEn ? "Architectural & Historical Context" : "Por qué importa"}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[var(--ink)]">{volume.body}</p>
          </section>

          {/* 3-photo grid (4 total photos per volume: 1 hero + 3 grid) */}
          <section aria-labelledby="gallery-heading" className="mt-12">
            <h2
              id="gallery-heading"
              className="font-serif-display text-3xl font-semibold text-[var(--ink)]"
            >
              {isEn ? "Visual Plates (3-Card Grid)" : "Tres miradas del tomo"}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {gridSlots.map((slot, idx) => {
                const placeLabel = volume.lugares[idx] ?? `${volume.zona} · Lugar ${idx + 1}`;
                const isPhoto = Boolean(slot && slot !== "a validar");
                return (
                  <figure
                    key={`${volume.slug}-slot-${idx}`}
                    className="m-0 border border-[var(--line)] bg-white"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--surface)]">
                      {isPhoto ? (
                        <Image
                          src={slot}
                          alt={placeLabel}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col justify-between p-4">
                          <Badge variant="outline">Foto {idx + 1} · A validar</Badge>
                          <p className="font-serif-display text-lg italic text-[var(--ink)]">
                            {placeLabel}
                          </p>
                        </div>
                      )}
                    </div>
                    <figcaption className="p-3 font-mono-label text-[11px] uppercase tracking-[0.1em] text-[var(--muted)]">
                      {placeLabel}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </section>

          {/* Timeline */}
          <section aria-labelledby="timeline-heading" className="mt-14">
            <h2
              id="timeline-heading"
              className="font-serif-display mb-6 text-3xl font-semibold text-[var(--ink)]"
            >
              {isEn ? "Historical Timeline" : "Línea de tiempo"}
            </h2>
            <Timeline items={volume.timeline} />
          </section>

          <QuoteBlock
            quote={volume.excerpt}
            cite={`${volume.title} · Monograph on Venezuela`}
          />

          {/* Suggested Route */}
          <section aria-labelledby="route-heading" className="mt-10">
            <h2
              id="route-heading"
              className="font-serif-display text-3xl font-semibold text-[var(--ink)]"
            >
              {isEn ? "Suggested Cultural Itinerary" : "Ruta sugerida"}
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-[var(--ink)]">{volume.route}</p>
          </section>

          {/* AEO/GEO Structured Table + FAQ */}
          <section aria-labelledby="aeo-heading" className="mt-14 border-t border-[var(--line)] pt-10">
            <h2
              id="aeo-heading"
              className="font-serif-display text-3xl font-semibold text-[var(--ink)]"
            >
              {isEn ? "Technical Sheet & Verified FAQ" : "Ficha técnica y preguntas frecuentes"}
            </h2>

            <div className="mt-6 overflow-x-auto border border-[var(--line)] bg-white">
              <table className="w-full border-collapse text-left text-sm">
                <tbody>
                  <tr className="border-b border-[var(--line)]">
                    <th className="font-mono-label bg-[var(--surface)] px-4 py-3 text-xs uppercase tracking-[0.12em]">
                      Entidad / Volumen
                    </th>
                    <td className="px-4 py-3">{volume.title}</td>
                  </tr>
                  <tr className="border-b border-[var(--line)]">
                    <th className="font-mono-label bg-[var(--surface)] px-4 py-3 text-xs uppercase tracking-[0.12em]">
                      Coordenadas
                    </th>
                    <td className="px-4 py-3 font-mono text-xs">{volume.coordenadas}</td>
                  </tr>
                  <tr className="border-b border-[var(--line)]">
                    <th className="font-mono-label bg-[var(--surface)] px-4 py-3 text-xs uppercase tracking-[0.12em]">
                      Lugares mapeables
                    </th>
                    <td className="px-4 py-3">{volume.lugares.join(" · ")}</td>
                  </tr>
                  <tr>
                    <th className="font-mono-label bg-[var(--surface)] px-4 py-3 text-xs uppercase tracking-[0.12em]">
                      Materialidad
                    </th>
                    <td className="px-4 py-3">{volume.materiales.join(", ")}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {volume.faq.length > 0 ? (
              <dl className="mt-8 space-y-6">
                {volume.faq.map((q) => (
                  <div key={q.question} className="border-b border-[var(--line)] pb-5">
                    <dt className="font-serif-display text-xl font-semibold text-[var(--ink)]">
                      {q.question}
                    </dt>
                    <dd className="mt-2 ml-0 text-base text-[var(--muted)]">{q.answer}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </section>
        </div>

        {/* Executive <30s Sidebar */}
        <aside
          aria-label={isEn ? "Executive summary" : "Resumen ejecutivo"}
          className="lg:col-span-4"
        >
          <div className="sticky top-6 border border-[var(--line)] bg-white p-6">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[var(--accent-text)]">
              {isEn ? "Executive Brief (<30s)" : "Lectura Executive (<30s)"}
            </p>
            <h2 className="font-serif-display mt-2 text-2xl font-semibold text-[var(--ink)]">
              {isEn ? "Verified Landmarks" : "Lugares reales del tomo"}
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[var(--ink)]">
              {volume.lugares.map((place) => (
                <li key={place}>{place}</li>
              ))}
            </ul>

            <div className="mt-6 border-t border-[var(--line)] pt-5">
              <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                {isEn ? "Materials" : "Materiales"}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {volume.materiales.map((mat) => (
                  <Badge key={mat} variant="outline">
                    {mat}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <CTAButton
                href={`/${loc}/reservar?vol=${encodeURIComponent(volume.slug)}`}
                variant="primaryDark"
                umamiEvent="volume_cta_reservar"
                umamiData={{ slug: volume.slug }}
                className="w-full"
              >
                {isEn ? "Plan private route" : "Planificar ruta privada"}
              </CTAButton>
              {nextVolume && nextVolume.slug !== volume.slug ? (
                <CTAButton
                  href={`/${loc}/volumes/${nextVolume.estadoSlug}/vol-${nextVolume.vol}`}
                  variant="secondary"
                  className="w-full"
                >
                  {isEn ? `Next: Vol ${nextVolume.vol}` : `Siguiente: Vol ${nextVolume.vol}`}
                </CTAButton>
              ) : (
                <CTAButton href={`/${loc}/volumes`} variant="secondary" className="w-full">
                  {isEn ? "All 72 volumes" : "Ver 72 volúmenes"}
                </CTAButton>
              )}
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
