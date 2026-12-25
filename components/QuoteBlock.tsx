export type QuoteBlockProps = {
  quote: string;
  cite: string;
  dark?: boolean;
};

/** Editorial pull quote framed by subtle horizontal rules. */
export default function QuoteBlock({ quote, cite, dark = false }: QuoteBlockProps) {
  return (
    <blockquote
      className={`mx-auto my-12 max-w-[1100px] px-6 py-8 ${
        dark
          ? "border-y border-[var(--line-dark)] text-[var(--paper-dark)]"
          : "border-y border-[var(--line)] text-[var(--ink)]"
      }`}
    >
      <p className="font-serif-display m-0 text-[clamp(1.4rem,3vw,2.15rem)] italic leading-snug">
        “{quote}”
      </p>
      <footer
        className={`font-mono-label mt-4 text-[11px] uppercase tracking-[0.16em] ${
          dark ? "text-[var(--accent)]" : "text-[var(--accent-text)]"
        }`}
      >
        — {cite}
      </footer>
    </blockquote>
  );
}
