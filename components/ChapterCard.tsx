import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export type ChapterCardProps = {
  href: string;
  title: string;
  kicker: string;
  excerpt: string;
  image: string;
  alt: string;
  coordinates?: string;
  validationStatus?: "verificado" | "lugares-verificados-fotos-a-validar" | "a validar";
  ctaLabel?: string;
};

/** Zero-radius editorial volume/chapter card with honest 'a validar' fallback plate. */
export default function ChapterCard({
  href,
  title,
  kicker,
  excerpt,
  image,
  alt,
  coordinates,
  validationStatus = "verificado",
  ctaLabel = "Leer volumen",
}: ChapterCardProps) {
  const hasRealImage = Boolean(image && image !== "a validar");

  return (
    <article className="flex flex-col justify-between rounded-none border border-[var(--line)] bg-white text-[var(--ink)] shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
      <div>
        <div className="relative aspect-[3/2] w-full overflow-hidden bg-[var(--surface)]">
          {hasRealImage ? (
            <Image
              src={image}
              alt={alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover"
            />
          ) : (
            <div
              role="img"
              aria-label={alt}
              className="flex h-full w-full flex-col justify-between bg-[linear-gradient(145deg,#EFE9DF_0%,#FAF7F2_100%)] p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <Badge variant="outline">Archivo visual · A validar</Badge>
                {coordinates ? (
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
                    {coordinates}
                  </span>
                ) : null}
              </div>
              <p className="font-serif-display border-l-2 border-[var(--accent)] pl-3 text-xl italic text-[var(--ink)]">
                {title}
              </p>
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--accent-text)]">
              {kicker}
            </p>
            {hasRealImage && validationStatus === "verificado" ? (
              <Badge variant="default">Foto verificada</Badge>
            ) : null}
          </div>
          <h3 className="font-serif-display mt-2 text-2xl font-semibold leading-tight text-[var(--ink)]">
            {title}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--muted)]">{excerpt}</p>
        </div>
      </div>

      <div className="px-6 pb-6">
        <Link
          href={href}
          className="inline-flex items-center justify-center rounded-full border border-[var(--ink)] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-[var(--ink)] no-underline transition hover:bg-[var(--ink)] hover:text-[var(--paper)]"
        >
          {ctaLabel} →
        </Link>
      </div>
    </article>
  );
}
