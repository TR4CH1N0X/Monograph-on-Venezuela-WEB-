import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type TimelineItem = {
  year: string;
  title: string;
  detail: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type Volume = {
  slug: string;
  estadoSlug: string;
  vol: 1 | 2 | 3;
  title: string;
  estado: string;
  zona: string;
  coordenadas: string;
  excerpt: string;
  lugares: string[];
  materiales: string[];
  hero: string;
  fotos: string[];
  validationStatus: "verificado" | "lugares-verificados-fotos-a-validar" | "a validar";
  route: string;
  timeline: TimelineItem[];
  faq: FaqItem[];
  body: string;
  order: number;
};

export type SpecialChapterCard = {
  tag: "Cultura" | "Arquitectura" | "Restaurante" | "Vida Nocturna";
  name: string;
  img?: string;
  alt: string;
  locationNote: string;
  validationStatus: "verificado" | "a-validar";
};

export type SpecialChapter = {
  slug: string;
  num: string;
  title: string;
  volumeRef: string;
  coordinates: string;
  intro: string;
  placesLine: string;
  material: string;
  light: string;
  heroImg?: string;
  heroAlt: string;
  heroStatus: "verificado" | "a-validar";
  grid: SpecialChapterCard[];
  body: string;
};

export type CuratedRoute = {
  slug: string;
  title: string;
  duration: string;
  audience: string;
  excerpt: string;
  volumes: string[];
  body: string;
};

const CONTENT_ROOT = path.join(process.cwd(), "content");

export function slugifyEntity(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function readMdxDirectory<T>(subdir: string, mapFn: (data: Record<string, unknown>, body: string, file: string) => T): T[] {
  const dir = path.join(CONTENT_ROOT, subdir);
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));
  return files.map((file) => {
    const raw = fs.readFileSync(path.join(dir, file), "utf8");
    const { data, content } = matter(raw);
    return mapFn(data as Record<string, unknown>, content.trim(), file);
  });
}

let cachedVolumes: Volume[] | null = null;

/** Load all 72 volumes from content/volumes/*.mdx sorted Caracas-first, then alphabetical. */
export function getAllVolumes(): Volume[] {
  if (cachedVolumes) return cachedVolumes;

  const volumes = readMdxDirectory<Volume>("volumes", (data, body, file) => {
    const estado = String(data.estado ?? "");
    const vol = Number(data.vol ?? 1) as 1 | 2 | 3;
    const slug = String(data.slug ?? file.replace(/\.mdx?$/, ""));
    return {
      slug,
      estadoSlug: slugifyEntity(estado),
      vol,
      title: String(data.title ?? slug),
      estado,
      zona: String(data.zona ?? ""),
      coordenadas: String(data.coordenadas ?? "a validar"),
      excerpt: String(data.excerpt ?? ""),
      lugares: Array.isArray(data.lugares) ? data.lugares.map(String) : [],
      materiales: Array.isArray(data.materiales) ? data.materiales.map(String) : [],
      hero: String(data.hero ?? "a validar"),
      fotos: Array.isArray(data.fotos) ? data.fotos.map(String) : [],
      validationStatus: (data.validationStatus as Volume["validationStatus"]) ?? "lugares-verificados-fotos-a-validar",
      route: String(data.route ?? ""),
      timeline: Array.isArray(data.timeline) ? (data.timeline as TimelineItem[]) : [],
      faq: Array.isArray(data.faq) ? (data.faq as FaqItem[]) : [],
      body,
      order: Number(data.order ?? 999),
    };
  });

  volumes.sort((a, b) => a.order - b.order || a.vol - b.vol);
  cachedVolumes = volumes;
  return volumes;
}

export function getVolumeBySlug(slug: string): Volume | undefined {
  return getAllVolumes().find((v) => v.slug === slug);
}

export function getVolumeByEntityAndVol(estadoSlug: string, volStr: string): Volume | undefined {
  const num = Number(volStr.replace(/^vol-?/i, ""));
  return getAllVolumes().find(
    (v) => v.estadoSlug === estadoSlug && v.vol === num,
  );
}

export function getVolumesByEntity(estadoSlug: string): Volume[] {
  return getAllVolumes().filter((v) => v.estadoSlug === estadoSlug);
}

export function getUniqueEntities(): { estado: string; estadoSlug: string; count: number }[] {
  const map = new Map<string, { estado: string; estadoSlug: string; count: number }>();
  for (const vol of getAllVolumes()) {
    const existing = map.get(vol.estadoSlug);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(vol.estadoSlug, { estado: vol.estado, estadoSlug: vol.estadoSlug, count: 1 });
    }
  }
  return Array.from(map.values());
}

/** Load the 4 dark special edition chapters for Caracas from content/chapters/*.mdx. */
export function getAllSpecialChapters(): SpecialChapter[] {
  const chapters = readMdxDirectory<SpecialChapter>("chapters", (data, body, file) => ({
    slug: String(data.slug ?? file.replace(/\.mdx?$/, "")),
    num: String(data.num ?? "01"),
    title: String(data.title ?? ""),
    volumeRef: String(data.volumeRef ?? ""),
    coordinates: String(data.coordinates ?? "a validar"),
    intro: String(data.intro ?? ""),
    placesLine: String(data.placesLine ?? ""),
    material: String(data.material ?? ""),
    light: String(data.light ?? ""),
    heroImg: data.heroImg ? String(data.heroImg) : undefined,
    heroAlt: String(data.heroAlt ?? ""),
    heroStatus: (data.heroStatus as SpecialChapter["heroStatus"]) ?? "a-validar",
    grid: Array.isArray(data.grid) ? (data.grid as SpecialChapterCard[]) : [],
    body,
  }));

  chapters.sort((a, b) => a.num.localeCompare(b.num));
  return chapters;
}

/** Load curated routes from content/routes/*.mdx. */
export function getAllRoutes(): CuratedRoute[] {
  return readMdxDirectory<CuratedRoute>("routes", (data, body, file) => ({
    slug: String(data.slug ?? file.replace(/\.mdx?$/, "")),
    title: String(data.title ?? ""),
    duration: String(data.duration ?? ""),
    audience: String(data.audience ?? ""),
    excerpt: String(data.excerpt ?? ""),
    volumes: Array.isArray(data.volumes) ? data.volumes.map(String) : [],
    body,
  }));
}
