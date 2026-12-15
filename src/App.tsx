import React from "react";
import heroImg from "./assets/b7b13ebd7c0d07af-image_20261104_002525.webp";
import museoSacro from "./assets/d0036b187d792ef7-image_20261104_002524.webp";
import casaNatal from "./assets/7512dc9481ff6e24-image_20261104_002524_1.webp";
import museoBolivariano from "./assets/8032ff13b637b668-image_20261104_002532.webp";
import plazaBolivar from "./assets/b7b13ebd7c0d07af-image_20261104_002525.webp";
import hacienda from "./assets/0f1d8cea0139a80e-image_20261104_002555.webp";
import calleHatillo from "./assets/e48539d3ce9d616b-image_20261104_002556.webp";
import tolon from "./assets/3808f52f71e51129-image_20261104_002557.webp";
import paseoHatillo from "./assets/2572dbb5df980ffa-image_20261104_002603.webp";

const shellStyle: React.CSSProperties = {
  boxSizing: "border-box",
  paddingTop: "var(--safe-area-inset-top)",
};

type Place = { img: string; alt: string; tag: string; name: string };
type Chapter = {
  num: string;
  title: string;
  intro: string;
  placesLine: string;
  material: string;
  light: string;
  hero: string;
  heroAlt: string;
  grid: Place[];
};

const chapters: Chapter[] = [
  {
    num: "01",
    title: "Libertador",
    intro: "El corazón histórico. Museos centenarios, la Catedral, la Plaza Bolívar y una escena gastronómica que va del bistrot de autor al pabellón criollo de autor.",
    placesLine: "Museo Sacro · Museo Bolivariano · Museo de Caracas · Plaza Bolívar · Plaza Caracas",
    material: "Piedra, madera oscura y hierro forjado",
    light: "Luz cenital filtrada por patios y claraboyas",
    hero: museoSacro,
    heroAlt: "Patio del Museo Sacro en Libertador",
    grid: [
      { img: casaNatal, alt: "Patio de la Casa Natal", tag: "Cultura", name: "Casa Natal · patio" },
      { img: museoBolivariano, alt: "Interior del Museo Bolivariano", tag: "Arquitectura", name: "Museo Bolivariano" },
      { img: plazaBolivar, alt: "Plaza Bolívar al atardecer", tag: "Restaurante", name: "Plaza Bolívar" },
      { img: museoSacro, alt: "Patio del Museo Sacro", tag: "Vida Nocturna", name: "Museo Sacro" },
    ],
  },
  {
    num: "02",
    title: "Chacao",
    intro: "Altamira, Plaza Francia y los bistrós de autor. Una arquitectura moderna que dialoga con la naturaleza del Ávila en el horizonte.",
    placesLine: "Altamira · Plaza Francia · Los Galpones · Chacao Este moderno",
    material: "Vidrio, acero, concreto pulido y vegetación viva",
    light: "Luz horizontal de atardecer contra el Ávila",
    hero: tolon,
    heroAlt: "Interior de lujo en Tolón, Chacao Este moderno",
    grid: [
      { img: casaNatal, alt: "Patio colonial en Chacao", tag: "Cultura", name: "Patios y memoria" },
      { img: museoBolivariano, alt: "Interior museístico en Chacao", tag: "Arquitectura", name: "Salas y arquitectura" },
      { img: plazaBolivar, alt: "Plaza al atardecer en Chacao", tag: "Restaurante", name: "La mesa al aire libre" },
      { img: museoSacro, alt: "Patio interior en Chacao", tag: "Vida Nocturna", name: "Patios de noche" },
    ],
  },
  {
    num: "03",
    title: "Baruta",
    intro: "Las Mercedes y Chuao. El comercio más denso del este, con una escena de coctelería y música en vivo que no duerme.",
    placesLine: "Las Mercedes · Tolón Fashion Mall · Plaza Alfredo Sadel · Chuao",
    material: "Mármol, latón, cuero y maderas cálidas",
    light: "Luz artificial escenográfica y reflejos nocturnos",
    hero: hacienda,
    heroAlt: "Patio de la Hacienda La Trinidad en Baruta",
    grid: [
      { img: tolon, alt: "Interior de lujo en Tolón", tag: "Cultura", name: "Tolón · interior" },
      { img: paseoHatillo, alt: "Paseo El Hatillo", tag: "Arquitectura", name: "Paseo y comercio" },
      { img: hacienda, alt: "Patio de la Hacienda La Trinidad", tag: "Restaurante", name: "Hacienda La Trinidad" },
      { img: calleHatillo, alt: "Calle colonial en El Hatillo", tag: "Vida Nocturna", name: "Calles que siguen" },
    ],
  },
  {
    num: "04",
    title: "El Hatillo",
    intro: "Pueblo colonial, montañas y silencio. Interiores que respiran madera, piedra y luz natural. La noche aquí es jazz y coctel lento.",
    placesLine: "Hacienda La Trinidad Parque Cultural · Paseo El Hatillo · Anfiteatro El Hatillo · Pueblo fundado en 1784",
    material: "Madera, piedra, teja y textiles artesanales",
    light: "Luz natural suave entre montañas",
    hero: calleHatillo,
    heroAlt: "Calle colonial de El Hatillo",
    grid: [
      { img: paseoHatillo, alt: "Paseo El Hatillo", tag: "Cultura", name: "Paseo El Hatillo" },
      { img: hacienda, alt: "Hacienda La Trinidad Parque Cultural", tag: "Arquitectura", name: "Hacienda La Trinidad" },
      { img: calleHatillo, alt: "Calle colonial de El Hatillo", tag: "Restaurante", name: "Calle colonial" },
      { img: tolon, alt: "Interior de lujo en Tolón", tag: "Vida Nocturna", name: "Tolón · noche" },
    ],
  },
];

export default function App() {
  return (
    <div data-safe-area-inset-root style={shellStyle} className="min-h-screen w-full bg-[var(--ink)] text-[var(--paper)] overflow-x-clip">
      {/* Top bar */}
      <header className="absolute inset-x-0 top-[var(--safe-area-inset-top)] z-20 flex items-center justify-between px-5 py-5 sm:px-10">
        <p className="text-[11px] tracking-[0.32em] uppercase text-white/80">Venezuela Interiores</p>
        <nav className="flex items-center gap-5 text-[11px] tracking-[0.22em] uppercase text-white/70">
          <a href="#municipios" className="hover:text-white">Capítulos</a>
          <a href="#serie" className="hidden sm:inline hover:text-white">Serie</a>
          <span className="hidden md:inline text-white/40">2026 · Caracas</span>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden text-center">
        <img src={heroImg} alt="Plaza Bolívar al atardecer, Caracas" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-[#0a0a0a]" />
        <div className="relative z-10 max-w-[820px] px-5 pt-24 pb-28 sm:px-8">
          <p className="mb-5 text-[11px] tracking-[0.34em] uppercase text-white/70">Monografía de Interiores · Colección</p>
          <h1 className="font-serif-display text-[clamp(3.2rem,9vw,7rem)] font-bold leading-[0.95] tracking-[0.08em]">CARACAS</h1>
          <p className="mx-auto mt-6 max-w-[580px] text-[clamp(1rem,2vw,1.22rem)] font-light leading-relaxed text-white/85 [overflow-wrap:anywhere]">
            Una monografía de interiores que recorre la cultura, la arquitectura, la mesa y la noche de la ciudad — en doble página, sin márgenes, con la precisión de un libro de colección.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href="#municipios" className="inline-block border border-white/40 px-8 py-4 text-[12px] tracking-[0.18em] uppercase transition hover:bg-[#f5f0eb] hover:text-[#0a0a0a] hover:border-[#f5f0eb]">Explorar la serie</a>
            <span className="text-[11px] tracking-[0.22em] uppercase text-white/60">Cuatro capítulos · 80 lugares</span>
          </div>
        </div>
        <a href="#municipios" className="scroll-hint absolute bottom-7 left-1/2 z-10 text-[10px] tracking-[0.28em] uppercase text-white/60" aria-label="Deslizar para explorar la serie">
          Desliza <span aria-hidden="true" className="mt-1 block text-center text-sm">↓</span>
        </a>
      </section>

      {/* SECTION HEADER */}
      <div id="municipios" className="px-5 py-20 text-center sm:py-24 sm:px-8">
        <p className="mb-4 text-[11px] tracking-[0.32em] uppercase text-white/50">Cuatro capítulos · 80 lugares</p>
        <h2 className="font-serif-display text-[clamp(2rem,5vw,3.6rem)] font-normal italic leading-tight [overflow-wrap:anywhere]">La ciudad, municipio a municipio</h2>
        <div className="chapter-rule mx-auto mt-10 max-w-[720px]" />
        <p className="mx-auto mt-6 max-w-[680px] text-[15px] leading-relaxed text-white/65 [overflow-wrap:anywhere]">
          Cada capítulo abre con una imagen grande y continúa con cuatro miradas: cultura, arquitectura, restaurante y vida nocturna. La serie se lee como un libro, pero se recorre como una ciudad.
        </p>
      </div>

      {/* CHAPTERS */}
      <main id="serie" className="mx-auto max-w-[1440px] px-3 pb-4 sm:px-6">
        {chapters.map((ch) => (
          <section key={ch.num} className="relative mb-24 sm:mb-32">
            <div className="chapter-card relative overflow-hidden">
              <img src={ch.hero} alt={ch.heroAlt} className="chapter-img block h-[70vh] min-h-[440px] w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/10" />
              <div className="absolute inset-x-0 bottom-0 flex items-end p-6 sm:p-10 lg:p-12">
                <div className="max-w-[560px]">
                  <p className="font-serif-display mb-2 text-[14px] text-white/50">{ch.num}</p>
                  <h3 className="font-serif-display text-[clamp(1.9rem,4.5vw,3rem)] font-normal leading-none [overflow-wrap:anywhere]">{ch.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/75 [overflow-wrap:anywhere]">{ch.intro}</p>
                  <p className="mt-4 border-t border-white/20 pt-3 text-[11px] tracking-[0.16em] uppercase leading-relaxed text-white/65 [overflow-wrap:anywhere]">{ch.placesLine}</p>
                </div>
              </div>
              <span className="absolute right-5 top-5 border border-white/25 bg-black/45 px-3 py-1.5 text-[10px] tracking-[0.24em] uppercase backdrop-blur-sm sm:right-8 sm:top-8">Capítulo {ch.num}</span>
            </div>

            <div className="relative z-[3] -mt-6 grid grid-cols-2 gap-[3px] px-2 sm:-mt-10 sm:grid-cols-4 sm:gap-[3px] sm:px-4 lg:grid-cols-4">
              {ch.grid.map((place) => (
                <article key={`${ch.num}-${place.name}`} className="place-card group relative aspect-[4/5] overflow-hidden bg-[#171512]">
                  <img src={place.img} alt={place.alt} className="place-img h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <span className="inline-block bg-black/65 px-2.5 py-1 text-[10px] tracking-[0.2em] uppercase text-white/90 backdrop-blur-sm">{place.tag}</span>
                    <p className="mt-2 text-[13px] font-medium leading-snug text-white [overflow-wrap:anywhere]">{place.name}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-2 px-2 text-[12px] leading-relaxed text-white/55 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-4">
              <p className="[overflow-wrap:anywhere]"><span className="text-[var(--gold)]">Material —</span> {ch.material}</p>
              <p className="sm:text-right [overflow-wrap:anywhere]"><span className="text-[var(--gold)]">Luz —</span> {ch.light}</p>
            </div>
          </section>
        ))}
      </main>

      {/* INDEX */}
      <section className="mx-auto max-w-[1100px] px-5 pb-24 sm:px-8">
        <div className="border-y border-white/15 py-10">
          <div className="grid gap-8 sm:grid-cols-3">
            <div><p className="text-[11px] tracking-[0.28em] uppercase text-white/45">Formato</p><p className="mt-3 text-[15px] leading-relaxed text-white/75">Doble página, sin márgenes. Fotografía cinematográfica y texto de colección.</p></div>
            <div><p className="text-[11px] tracking-[0.28em] uppercase text-white/45">Recorrido</p><p className="mt-3 text-[15px] leading-relaxed text-white/75">Del centro histórico a la montaña. Cuatro municipios, una misma ciudad que cambia con la luz.</p></div>
            <div><p className="text-[11px] tracking-[0.28em] uppercase text-white/45">Edición</p><p className="mt-3 text-[15px] leading-relaxed text-white/75">Venezuela Interiores · 2026. Caracas en capítulo, imagen y memoria.</p></div>
          </div>
        </div>
      </section>

      {/* INSTAGRAM CTA */}
      <section className="relative overflow-hidden px-5 py-24 text-center sm:py-32">
        <img src={paseoHatillo} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-[#0a0a0a]/80" />
        <div className="relative z-10 mx-auto max-w-[720px]">
          <p className="mb-4 text-[11px] tracking-[0.32em] uppercase text-white/55">Serie en tiempo real</p>
          <h2 className="font-serif-display text-[clamp(2rem,5vw,3.5rem)] font-normal leading-tight [overflow-wrap:anywhere]">Sigue la serie en tiempo real</h2>
          <p className="mx-auto mt-5 max-w-[560px] text-[16px] leading-relaxed text-white/70 [overflow-wrap:anywhere]">Cada doble página, antes de imprimirse, vive primero en el feed. Carruseles de 5 slides con la misma fotografía cinematográfica.</p>
          <p className="font-serif-display mt-8 inline-block border-b border-white/30 pb-1 text-[24px] italic">@tu-handle</p>
        </div>
      </section>

      <footer className="px-5 py-12 text-center sm:px-8">
        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[11px] tracking-[0.18em] uppercase text-white/50">
          <a href="#municipios" className="hover:text-white">Instagram</a>
          <a href="#serie" className="hover:text-white">Newsletter</a>
          <a href="#municipios" className="hover:text-white">Contacto</a>
        </nav>
        <p className="mt-6 text-[11px] tracking-[0.16em] uppercase text-white/30">© 2026 · Monografía de Interiores · Caracas</p>
        <p className="mt-2 text-[11px] tracking-[0.2em] uppercase text-white/25">Venezuela Interiores</p>
      </footer>
    </div>
  );
}
