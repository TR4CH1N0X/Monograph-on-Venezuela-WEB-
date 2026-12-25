import { NextResponse } from "next/server";

type LeadBody = {
  name?: string;
  email?: string;
  profile?: string;
  volumeSlug?: string;
  estado?: string;
  notes?: string;
  locale?: string;
};

/** Lead intake endpoint forwarding validated requests to n8n -> Mautic when configured. */
export async function POST(request: Request) {
  let body: LeadBody;
  try {
    body = (await request.json()) as LeadBody;
  } catch {
    return NextResponse.json({ ok: false, message: "JSON inválido." }, { status: 400 });
  }

  const email = (body.email ?? "").trim();
  const name = (body.name ?? "").trim();

  if (!email.includes("@") || !name) {
    return NextResponse.json(
      { ok: false, message: "Nombre y correo electrónico válido son obligatorios." },
      { status: 400 },
    );
  }

  const payload = {
    name,
    email,
    profile: body.profile ?? "Coleccionista de arte",
    volumeSlug: body.volumeSlug ?? "caracas-vol-1-centro-historico",
    estado: body.estado ?? "Caracas",
    notes: body.notes ?? "",
    locale: body.locale ?? "es",
    submittedAt: new Date().toISOString(),
  };

  const webhookUrl = process.env.N8N_LEAD_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json({
      ok: true,
      mode: "preview_sin_webhook",
      message: `Ficha registrada para ${payload.volumeSlug}.`,
      payload,
    });
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { ok: false, message: "El webhook n8n rechazó la solicitud." },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      mode: "n8n_conectado",
      message: `Itinerario solicitado para ${payload.volumeSlug}.`,
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Error al conectar con el servicio n8n." },
      { status: 502 },
    );
  }
}
