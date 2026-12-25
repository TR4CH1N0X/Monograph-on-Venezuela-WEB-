"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trackUmamiEvent } from "@/lib/umami";

type ReservationFormProps = {
  volumes: { slug: string; title: string; estado: string }[];
  defaultVolume?: string;
  locale?: "es" | "en";
};

/** Lead intake form connected to /api/leads (n8n -> Mautic) with Umami tracking. */
export default function ReservationForm({
  volumes,
  defaultVolume,
  locale = "es",
}: ReservationFormProps) {
  const isEn = locale === "en";
  const [selectedSlug, setSelectedSlug] = useState(
    defaultVolume || volumes[0]?.slug || "caracas-vol-1-centro-historico",
  );
  const [profile, setProfile] = useState("Coleccionista de arte");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    ok: boolean;
    mode?: string;
    message: string;
  } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setResult(null);

    const chosen = volumes.find((v) => v.slug === selectedSlug);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          profile,
          volumeSlug: selectedSlug,
          estado: chosen?.estado ?? "Venezuela",
          notes: notes.trim(),
          locale,
        }),
      });
      const data = (await response.json()) as {
        ok: boolean;
        mode?: string;
        message?: string;
      };
      setResult({
        ok: response.ok && data.ok,
        mode: data.mode,
        message:
          data.message ||
          (isEn ? "Request received." : "Solicitud procesada correctamente."),
      });
      if (response.ok && data.ok) {
        trackUmamiEvent("lead_submit", { volume: selectedSlug, profile });
      }
    } catch {
      setResult({
        ok: false,
        message: isEn
          ? "Could not submit right now. Please try again."
          : "No fue posible procesar la solicitud en este momento.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-6 border border-[var(--line)] bg-white p-6 sm:grid-cols-2 sm:p-10"
    >
      <div className="sm:col-span-2">
        <label
          htmlFor="res-volume"
          className="font-mono-label mb-2 block text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]"
        >
          {isEn ? "Volume of interest (72 available)" : "Volumen de interés (72 disponibles)"}
        </label>
        <select
          id="res-volume"
          value={selectedSlug}
          onChange={(e) => setSelectedSlug(e.target.value)}
          className="w-full rounded-[6px] border border-[var(--line)] bg-white px-4 py-3 text-[15px] text-[var(--ink)]"
        >
          {volumes.map((v) => (
            <option key={v.slug} value={v.slug}>
              {v.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="res-name"
          className="font-mono-label mb-2 block text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]"
        >
          {isEn ? "Full name" : "Nombre completo"}
        </label>
        <Input
          id="res-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={isEn ? "Your name" : "Nombre y apellido"}
        />
      </div>

      <div>
        <label
          htmlFor="res-email"
          className="font-mono-label mb-2 block text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]"
        >
          {isEn ? "Email" : "Correo electrónico"}
        </label>
        <Input
          id="res-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="nombre@dominio.com"
        />
      </div>

      <div className="sm:col-span-2">
        <label
          htmlFor="res-profile"
          className="font-mono-label mb-2 block text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]"
        >
          {isEn ? "Reader & travel profile" : "Perfil de lectura y viaje"}
        </label>
        <select
          id="res-profile"
          value={profile}
          onChange={(e) => setProfile(e.target.value)}
          className="w-full rounded-[6px] border border-[var(--line)] bg-white px-4 py-3 text-[15px] text-[var(--ink)]"
        >
          <option value="Coleccionista de arte">
            {isEn ? "Art & architecture collector" : "Coleccionista de arte y arquitectura"}
          </option>
          <option value="Académico / Historiador">
            {isEn ? "Academic / Historian" : "Académico / Historiador"}
          </option>
          <option value="Empresario / Viaje privado">
            {isEn ? "Executive / Private travel" : "Empresario / Viaje privado"}
          </option>
        </select>
      </div>

      <div className="sm:col-span-2">
        <label
          htmlFor="res-notes"
          className="font-mono-label mb-2 block text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]"
        >
          {isEn ? "Preferred dates or heritage interests" : "Fechas estimadas o intereses patrimoniales"}
        </label>
        <textarea
          id="res-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={
            isEn
              ? "Private museum access, colonial architecture, multi-state route..."
              : "Acceso curado a museos, arquitectura colonial, ruta combinada..."
          }
          className="w-full rounded-[6px] border border-[var(--line)] bg-white px-4 py-3 text-[15px] text-[var(--ink)]"
        />
      </div>

      <div className="sm:col-span-2">
        <Button type="submit" variant="primary" size="lg" disabled={submitting}>
          {submitting
            ? isEn ? "Sending..." : "Procesando..."
            : isEn ? "Request private itinerary" : "Solicitar itinerario privado"}
        </Button>
      </div>

      {result ? (
        <div
          role="status"
          aria-live="polite"
          className={`sm:col-span-2 border p-4 text-sm ${
            result.ok
              ? "border-[var(--accent)] bg-[var(--surface)] text-[var(--ink)]"
              : "border-red-700 bg-red-50 text-red-900"
          }`}
        >
          <p className="font-medium">{result.message}</p>
          {result.mode === "preview_sin_webhook" ? (
            <p className="font-mono-label mt-1 text-[11px] text-[var(--muted)]">
              {isEn
                ? "Local preview mode: set N8N_LEAD_WEBHOOK_URL to forward to Mautic."
                : "Modo local sin webhook externo: configura N8N_LEAD_WEBHOOK_URL para conectar n8n y Mautic."}
            </p>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}
