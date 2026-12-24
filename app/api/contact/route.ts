import { NextResponse } from "next/server";

// Envía cada contacto del formulario por email usando Resend (https://resend.com).
// Necesita una variable de entorno en Vercel: RESEND_API_KEY
// Opcional: CONTACT_TO_EMAIL y CONTACT_FROM_EMAIL.

const TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? "wearedosstudio@gmail.com";
// Hasta que verifiques tu dominio en Resend, deja este remitente.
// Cuando lo verifiques, cámbialo por algo como "Dos Studio <web@dosstudiomarketing.com>".
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL ?? "Web Dos Studio <onboarding@resend.dev>";

/** Longitud máxima de cada campo (caracteres). */
const LIMITS = { name: 100, email: 200, company: 120, service: 80, plan: 120, message: 5000 } as const;
type Field = keyof typeof LIMITS;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Un humano tarda más que esto en rellenar el formulario; un bot, no. */
const MIN_FILL_MS = 3000;

/**
 * Límite de envíos por IP: 5 cada 10 minutos. Vive en la memoria de cada
 * instancia, así que es una barrera básica contra ráfagas, no un sistema
 * antiabuso completo.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // evita que el mapa crezca sin límite
  return recent.length > MAX_PER_WINDOW;
}

/** Convierte a texto, elimina caracteres de control y recorta al máximo permitido. */
function clean(value: unknown, field: Field, singleLine = true) {
  if (typeof value !== "string") return "";
  const text = singleLine ? value.replace(/[\r\n\t]+/g, " ") : value.replace(/\r\n?/g, "\n");
  // eslint-disable-next-line no-control-regex
  return text.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, LIMITS[field]);
}

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "desconocida";
    if (rateLimited(ip)) {
      return NextResponse.json({ error: "Demasiados envíos. Inténtalo de nuevo en unos minutos." }, { status: 429 });
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Solicitud no válida." }, { status: 400 });
    }
    const raw = body as Record<string, unknown>;

    // Trampas para bots: campo invisible rellenado o envío demasiado rápido.
    // Se responde "ok" para no darles pistas, pero no se envía nada.
    const elapsed = Number(raw.elapsed);
    if ((typeof raw.website === "string" && raw.website.trim() !== "") || (Number.isFinite(elapsed) && elapsed < MIN_FILL_MS)) {
      return NextResponse.json({ ok: true });
    }

    const name = clean(raw.name, "name");
    const email = clean(raw.email, "email");
    const company = clean(raw.company, "company");
    const service = clean(raw.service, "service");
    const plan = clean(raw.plan, "plan");
    const message = clean(raw.message, "message", false);

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Faltan campos obligatorios." }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "El email no es válido." }, { status: 400 });
    }

    // Sin datos personales en los registros: solo constancia de que ha llegado.
    console.log("Nuevo contacto recibido", { service: service || "-", plan: plan || "-" });

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      // Solo si falta la clave: el contacto queda en los registros para no perderlo.
      console.error("Falta RESEND_API_KEY: el contacto NO se ha enviado por email.", { name, email, company, service, plan, message });
      return NextResponse.json({ ok: true });
    }

    const text = [
      `Nombre: ${name}`,
      `Email: ${email}`,
      `Empresa: ${company || "-"}`,
      `Servicio: ${service || "-"}`,
      `Plan: ${plan || "-"}`,
      "",
      "Mensaje:",
      message,
    ].join("\n");

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [TO_EMAIL],
        reply_to: email,
        subject: `Nuevo lead web: ${name}${company ? ` (${company})` : ""}`,
        text,
      }),
    });

    if (!res.ok) {
      console.error("Error de Resend:", res.status);
      return NextResponse.json({ error: "No se pudo enviar el mensaje." }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "No se pudo procesar la solicitud." }, { status: 500 });
  }
}
