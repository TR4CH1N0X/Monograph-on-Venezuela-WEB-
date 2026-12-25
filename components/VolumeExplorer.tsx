"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

export type ExplorerVolume = {
  slug: string;
  estadoSlug: string;
  vol: 1 | 2 | 3;
  title: string;
  estado: string;
  zona: string;
  coordenadas: string;
  lugaresCount: number;
  validationStatus: string;
  order: number;
};

type VolumeExplorerProps = {
  volumes: ExplorerVolume[];
  entities: string[];
  locale?: "es" | "en";
};

/** Interactive filterable catalog of all 72 MDX volumes. */
export default function VolumeExplorer({
  volumes,
  entities,
  locale = "es",
}: VolumeExplorerProps) {
  const [query, setQuery] = useState("");
  const [selectedEntity, setSelectedEntity] = useState("Todas");
  const [statusFilter, setStatusFilter] = useState<"all" | "verificado" | "pendiente">("all");

  const isEn = locale === "en";

  const verifiedPhotoCount = useMemo(
    () => volumes.filter((v) => v.validationStatus === "verificado").length,
    [volumes],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return volumes.filter((v) => {
      const matchesEntity = selectedEntity === "Todas" || v.estado === selectedEntity;
      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "verificado"
          ? v.validationStatus === "verificado"
          : v.validationStatus !== "verificado");
      const matchesQuery =
        !q ||
        v.title.toLowerCase().includes(q) ||
        v.estado.toLowerCase().includes(q) ||
        v.zona.toLowerCase().includes(q);
      return matchesEntity && matchesStatus && matchesQuery;
    });
  }, [volumes, query, selectedEntity, statusFilter]);

  return (
    <div>
      <div className="grid gap-4 border-y border-[var(--line)] py-6 md:grid-cols-3">
        <div>
          <label
            htmlFor="volume-search"
            className="font-mono-label mb-2 block text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]"
          >
            {isEn ? "Search city or volume" : "Buscar localidad o volumen"}
          </label>
          <Input
            id="volume-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isEn ? "e.g. Coro, Canaima, Caracas..." : "Ej. Coro, Canaima, Caracas..."}
          />
        </div>

        <div>
          <label
            htmlFor="entity-filter"
            className="font-mono-label mb-2 block text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]"
          >
            {isEn ? "Entity (24)" : "Entidad (24)"}
          </label>
          <select
            id="entity-filter"
            value={selectedEntity}
            onChange={(e) => setSelectedEntity(e.target.value)}
            className="w-full rounded-[6px] border border-[var(--line)] bg-white px-4 py-3 text-[15px] text-[var(--ink)]"
          >
            <option value="Todas">{isEn ? "All entities (72 volumes)" : "Todas las entidades (72)"}</option>
            {entities.map((entity) => (
              <option key={entity} value={entity}>
                {entity}
              </option>
            ))}
          </select>
        </div>

        <div>
          <span className="font-mono-label mb-2 block text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
            {isEn ? "Photography status" : "Estado fotográfico"}
          </span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar estado">
            {[
              { id: "all", label: `${isEn ? "All" : "Todos"} (${volumes.length})` },
              { id: "verificado", label: `${isEn ? "Photos ready" : "Con fotos"} (${verifiedPhotoCount})` },
              { id: "pendiente", label: `${isEn ? "Photos pending" : "Fotos a validar"} (${volumes.length - verifiedPhotoCount})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id as "all" | "verificado" | "pendiente")}
                aria-pressed={statusFilter === tab.id}
                className={`rounded-[6px] border px-3 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] transition ${
                  statusFilter === tab.id
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]"
                    : "border-[var(--line)] bg-white text-[var(--ink)] hover:border-[var(--ink)]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="font-mono-label mt-6 text-[12px] uppercase tracking-[0.14em] text-[var(--muted)]">
        {isEn
          ? `Showing ${filtered.length} of ${volumes.length} verified MDX volumes`
          : `Mostrando ${filtered.length} de ${volumes.length} volúmenes MDX`}
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => {
          const isPhotoReady = item.validationStatus === "verificado";
          return (
            <article
              key={item.slug}
              className="flex flex-col justify-between rounded-none border border-[var(--line)] bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
                    #{String(item.order).padStart(2, "0")} · {item.estado} · Vol {item.vol}
                  </span>
                  <Badge variant={isPhotoReady ? "default" : "outline"}>
                    {isPhotoReady
                      ? isEn ? "Verified" : "Foto verificada"
                      : isEn ? "Photos pending" : "Fotos a validar"}
                  </Badge>
                </div>

                <h3 className="font-serif-display mt-3 text-2xl font-semibold leading-snug text-[var(--ink)]">
                  {item.zona}
                </h3>
                <p className="font-mono-label mt-2 text-[11px] text-[var(--muted)]">
                  {item.coordenadas} · {item.lugaresCount} {isEn ? "places" : "lugares"}
                </p>
              </div>

              <div className="mt-5 border-t border-[var(--line)] pt-4">
                <Link
                  href={`/${locale}/volumes/${item.estadoSlug}/vol-${item.vol}`}
                  className="font-mono-label inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] no-underline hover:text-[var(--accent-text)]"
                >
                  {isEn ? "Open monograph" : "Abrir monografía"} →
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
