export type TimelineProps = {
  items: { year: string; title: string; detail: string }[];
};

/** Chronological historical timeline component for volume audit views. */
export default function Timeline({ items }: TimelineProps) {
  return (
    <ol className="m-0 list-none border-l-2 border-[var(--line)] p-0">
      {items.map((item) => (
        <li key={`${item.year}-${item.title}`} className="pb-6 pl-6 last:pb-0">
          <span className="font-mono-label text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-text)]">
            {item.year}
          </span>
          <h3 className="font-serif-display mt-1 text-xl font-semibold text-[var(--ink)]">
            {item.title}
          </h3>
          <p className="mt-1 text-[15px] leading-relaxed text-[var(--muted)]">{item.detail}</p>
        </li>
      ))}
    </ol>
  );
}
