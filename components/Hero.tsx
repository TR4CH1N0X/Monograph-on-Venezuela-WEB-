import Image from "next/image";
import CTAButton from "./CTAButton";

type HeroStat = {
  value: string;
  label: string;
};

export type HeroProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  image?: string;
  imageAlt?: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  stats: HeroStat[];
};

/** Full-bleed editorial Hero optimized for <30s executive value comprehension and LCP priority. */
export default function Hero({
  eyebrow,
  title,
  subtitle,
  image = "/images/caracas-plaza-bolivar.webp",
  imageAlt = "Plaza Bolívar y Catedral de Caracas al atardecer",
  primary,
  secondary,
  stats,
}: HeroProps) {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex min-h-[88svh] flex-col items-center justify-center overflow-hidden bg-[var(--ink-dark)] text-[var(--paper-dark)]"
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/70 via-[#0a0a0a]/55 to-[#0a0a0a]" />

      <div className="relative z-10 mx-auto max-w-[960px] px-6 py-24 text-center sm:px-8">
        <p className="font-mono-label text-[12px] uppercase tracking-[0.26em] text-[var(--accent)]">
          {eyebrow}
        </p>
        <h1
          id="hero-title"
          className="font-serif-display mt-4 text-[clamp(3rem,8vw,6.25rem)] font-bold leading-[0.96] tracking-[0.04em] text-[var(--paper-dark)]"
        >
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-[660px] text-[clamp(1.05rem,2vw,1.25rem)] font-light leading-relaxed text-[#f5f0eb]/90">
          {subtitle}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <CTAButton
            href={primary.href}
            variant="primary"
            umamiEvent="hero_primary_cta"
            umamiData={{ label: primary.label }}
          >
            {primary.label}
          </CTAButton>
          <CTAButton
            href={secondary.href}
            variant="secondaryDark"
            umamiEvent="hero_secondary_cta"
            umamiData={{ label: secondary.label }}
          >
            {secondary.label}
          </CTAButton>
        </div>

        <dl className="mx-auto mt-14 grid max-w-[720px] grid-cols-1 gap-6 border-t border-white/20 pt-8 sm:grid-cols-3">
          {stats.map((item) => (
            <div key={item.label}>
              <dt className="font-serif-display text-3xl font-semibold text-[var(--paper-dark)]">
                {item.value}
              </dt>
              <dd className="font-mono-label mt-1 text-[11px] uppercase tracking-[0.16em] text-[var(--muted-dark)]">
                {item.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
