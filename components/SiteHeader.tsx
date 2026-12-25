import Link from "next/link";

/** Global header navigation with 6px nav link radius and locale switch. */
export default function SiteHeader({ locale = "es" }: { locale?: "es" | "en" }) {
  const isEn = locale === "en";
  return (
    <header className="border-b border-[var(--line)] bg-[var(--paper)] text-[var(--ink)]">
      <nav
        aria-label={isEn ? "Primary navigation" : "Navegación principal"}
        className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-6 py-4"
      >
        <Link
          href={`/${locale}`}
          className="font-serif-display text-xl font-bold tracking-tight text-[var(--ink)] no-underline"
        >
          Monograph <span className="text-[var(--accent-text)]">on Venezuela</span>
        </Link>

        <div className="flex flex-wrap items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] sm:gap-2">
          <Link
            href={`/${locale}/capitulos`}
            className="rounded-[6px] px-3 py-2 text-[var(--ink)] no-underline transition hover:bg-[var(--surface)]"
          >
            {isEn ? "Caracas 4 Chapters" : "Capítulos"}
          </Link>
          <Link
            href={`/${locale}/volumes`}
            className="rounded-[6px] px-3 py-2 text-[var(--ink)] no-underline transition hover:bg-[var(--surface)]"
          >
            {isEn ? "72 Volumes" : "72 Volúmenes"}
          </Link>
          <Link
            href={`/${locale}/rutas`}
            className="rounded-[6px] px-3 py-2 text-[var(--ink)] no-underline transition hover:bg-[var(--surface)]"
          >
            {isEn ? "Routes" : "Rutas"}
          </Link>
          <Link
            href={`/${locale}/blog`}
            className="rounded-[6px] px-3 py-2 text-[var(--ink)] no-underline transition hover:bg-[var(--surface)]"
          >
            {isEn ? "Essays" : "Artículos"}
          </Link>
          <Link
            href={`/${locale}/reservar`}
            className="rounded-[6px] bg-[var(--ink)] px-3 py-2 text-[var(--paper)] no-underline transition hover:bg-[var(--accent)] hover:text-[var(--ink-dark)]"
          >
            {isEn ? "Book Route" : "Reservar"}
          </Link>
          <Link
            href={isEn ? "/es" : "/en"}
            lang={isEn ? "es" : "en"}
            className="rounded-[6px] border border-[var(--line)] px-2.5 py-1.5 text-[var(--muted)] no-underline transition hover:border-[var(--ink)] hover:text-[var(--ink)]"
          >
            {isEn ? "ES" : "EN"}
          </Link>
        </div>
      </nav>
    </header>
  );
}
