import Link from "next/link";

/** Global footer linking all sections including Decap CMS admin. */
export default function Footer({ locale = "es" }: { locale?: "es" | "en" }) {
  const isEn = locale === "en";
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--paper)] px-6 py-12 text-[var(--muted)]">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-6 text-sm">
        <div>
          <strong className="font-serif-display text-lg text-[var(--ink)]">
            Monograph on Venezuela
          </strong>
          <p className="mt-1">
            {isEn
              ? "Venezuela Interiores · 72-volume historical architecture & luxury cultural travel monograph."
              : "Venezuela Interiores · Colección monográfica de 72 volúmenes sobre patrimonio histórico venezolano."}
          </p>
        </div>
        <nav
          aria-label={isEn ? "Footer navigation" : "Navegación de pie de página"}
          className="font-mono-label flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.14em]"
        >
          <Link href={`/${locale}/capitulos`} className="rounded-[6px] px-2 py-1 hover:text-[var(--ink)]">
            {isEn ? "Chapters" : "Capítulos"}
          </Link>
          <Link href={`/${locale}/volumes`} className="rounded-[6px] px-2 py-1 hover:text-[var(--ink)]">
            {isEn ? "72 Volumes" : "72 Volúmenes"}
          </Link>
          <Link href={`/${locale}/rutas`} className="rounded-[6px] px-2 py-1 hover:text-[var(--ink)]">
            {isEn ? "Routes" : "Rutas"}
          </Link>
          <Link href={`/${locale}/reservar`} className="rounded-[6px] px-2 py-1 hover:text-[var(--ink)]">
            {isEn ? "Reserve" : "Reservar"}
          </Link>
          <Link href={`/${locale}/guias`} className="rounded-[6px] px-2 py-1 hover:text-[var(--ink)]">
            {isEn ? "Dossiers" : "Guías"}
          </Link>
          <a href="/admin" className="rounded-[6px] px-2 py-1 hover:text-[var(--ink)]">
            Admin CMS
          </a>
        </nav>
      </div>
    </footer>
  );
}
