import type { Metadata } from "next";
import Image from "next/image";
import CTAButton from "@/components/CTAButton";
import { getAllSpecialChapters } from "@/lib/content";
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
        ? "Caracas — 4-Chapter Dark Monograph Edition"
        : "Caracas — Monografía Especial de 4 Capítulos",
    description:
      "Edición especial oscura de Caracas municipio a municipio: 01 Libertador, 02 Chacao, 03 Baruta y 04 El Hatillo en formato doble página sin bordes.",
    path: `/${loc}/capitulos`,
    locale: loc,
  });
}

export default async function CapitulosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = locale === "en" ? "en" : "es";
  const isEn = loc === "en";
  const chapters = getAllSpecialChapters();

  return (
    <div className="bg-[var(--ink-dark)] text-[var(--paper-dark)]">
      <section className="relative flex min-h-[72svh] flex-col items-center justify-center overflow-hidden text-center">
        <Image
          src="/images/caracas-plaza-bolivar.webp"
          alt="Plaza Bolívar de Caracas al atardecer"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/65 via-[#0a0a0a]/45 to-[#0a0a0a]" />
        <div className="relative z-10 max-w-[820px] px-6 py-24">
          <p className="font-mono-label text-[11px] uppercase tracking-[0.28em] text-[var(--accent)]">
            {isEn ? "Special Dark Edition · Caracas" : "Edición Especial Dark · Caracas"}
          </p>
          <h1 className="font-serif-display mt-4 text-[clamp(3rem,8vw,6rem)] font-bold leading-[0.95] tracking-[0.06em]">
            CARACAS
          </h1>
          <p className="mx-auto mt-6 max-w-[600px] text-lg font-light text-[#f5f0eb]/90">
            {isEn
              ? "Four municipalities — Libertador, Chacao, Baruta and El Hatillo — framed in full-bleed plates and verified materiality."
              : "Cuatro municipios — Libertador, Chacao, Baruta y El Hatillo — recorridos a sangre con fotografía verificada y láminas editoriales honestas."}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <CTAButton href={`/${loc}/reservar`} variant="primary">
              {isEn ? "Plan Caracas route" : "Planificar ruta Caracas"}
            </CTAButton>
            <CTAButton href={`/${loc}/volumes/caracas/vol-1`} variant="secondaryDark">
              {isEn ? "Read Vol I Audit" : "Leer ficha técnica Vol I"}
            </CTAButton>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6">
        {chapters.map((ch) => (
          <section
            key={ch.slug}
            aria-labelledby={`ch-${ch.num}`}
            className="mb-24 last:mb-8"
          >
            <div className="relative overflow-hidden border border-white/15 bg-[#12100e]">
              {ch.heroImg ? (
                <div className="relative h-[68vh] min-h-[420px] w-full">
                  <Image
                    src={ch.heroImg}
                    alt={ch.heroAlt}
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div
                  role="img"
                  aria-label={ch.heroAlt}
                  className="flex h-[68vh] min-h-[420px] w-full flex-col justify-between bg-[radial-gradient(circle_at_top_right,rgba(176,141,87,0.16),transparent_55%),#141210] p-8 sm:p-12"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono-label border border-[var(--accent)]/60 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
                      {isEn ? "Visual archive · Pending validation" : "Archivo visual · A validar"}
                    </span>
                    <span className="font-mono-label text-[11px] text-[var(--muted-dark)]">
                      {ch.coordinates}
                    </span>
                  </div>
                  <p className="font-serif-display max-w-[540px] border-l-2 border-[var(--accent)] pl-5 text-2xl italic">
                    {ch.placesLine}
                  </p>
                  <div className="h-24" aria-hidden="true" />
                </div>
              )}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/95 via-[#0a0a0a]/25 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
                <p className="font-mono-label text-[12px] uppercase tracking-[0.2em] text-[var(--accent)]">
                  {ch.num} · {ch.volumeRef}
                </p>
                <h2
                  id={`ch-${ch.num}`}
                  className="font-serif-display mt-2 text-[clamp(2rem,4.5vw,3.2rem)] font-semibold leading-none"
                >
                  {ch.title}
                </h2>
                <p className="mt-3 max-w-[600px] text-[15px] text-[#f5f0eb]/85">{ch.intro}</p>
                <p className="font-mono-label mt-4 border-t border-white/20 pt-3 text-[11px] uppercase tracking-[0.14em] text-[#f5f0eb]/75">
                  {ch.placesLine}
                </p>
              </div>
            </div>

            <div className="relative z-10 -mt-6 grid grid-cols-1 gap-2 px-2 sm:grid-cols-2 sm:px-4 lg:grid-cols-4">
              {ch.grid.map((card) => (
                <article
                  key={`${ch.num}-${card.tag}-${card.name}`}
                  className="relative aspect-[4/3] overflow-hidden border border-white/15 bg-[#151310]"
                >
                  {card.img ? (
                    <>
                      <Image
                        src={card.img}
                        alt={card.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-[#0a0a0a]/20 to-transparent" />
                    </>
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-label border border-white/25 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em]">
                          {card.tag}
                        </span>
                        <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                          A validar
                        </span>
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    {card.img ? (
                      <span className="font-mono-label inline-block bg-black/75 px-2 py-1 text-[10px] uppercase tracking-[0.16em]">
                        {card.tag}
                      </span>
                    ) : null}
                    <p className="mt-2 text-sm font-medium text-[var(--paper-dark)]">{card.name}</p>
                    <p className="mt-1 text-xs text-[var(--muted-dark)]">{card.locationNote}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-6 flex flex-col justify-between gap-2 px-2 text-xs text-[var(--muted-dark)] sm:flex-row sm:px-4">
              <p>
                <span className="font-mono-label uppercase tracking-[0.12em] text-[var(--accent)]">
                  Material —{" "}
                </span>
                {ch.material}
              </p>
              <p>
                <span className="font-mono-label uppercase tracking-[0.12em] text-[var(--accent)]">
                  Luz —{" "}
                </span>
                {ch.light}
              </p>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
