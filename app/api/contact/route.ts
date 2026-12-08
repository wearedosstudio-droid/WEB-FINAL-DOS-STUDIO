import { NextResponse } from "next/server";

// Envía cada contacto del formulario por email usando Resend (https://resend.com).
// Necesita una variable de entorno en Vercel: RESEND_API_KEY
// Opcional: CONTACT_TO_EMAIL (si no está, se usa wearedosstudio@gmail.com)

const TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? "wearedosstudio@gmail.com";
// Hasta que verifiques tu dominio en Resend, deja este remitente.
// Cuando lo verifiques, cámbialo por algo como "Dos Studio <web@dosstudiomarketing.com>".
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL ?? "Web Dos Studio <onboarding@resend.dev>";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, service, plan, message } = body ?? {};

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Faltan campos obligatorios." }, { status: 400 });
    }

    const lead = { name, email, company, service, plan, message };
    // Copia en los logs por si acaso (Vercel los guarda poco tiempo).
    console.log("Nuevo contacto recibido:", lead);

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      // Mientras no se configure la clave, el formulario sigue funcionando para el visitante,
      // pero el contacto solo queda en los logs.
      console.error("Falta RESEND_API_KEY: el contacto NO se ha enviado por email.");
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
      String(message),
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
        reply_to: String(email),
        subject: `Nuevo lead web: ${name}${company ? ` (${company})` : ""}`,
        text,
      }),
    });

    if (!res.ok) {
      console.error("Error de Resend:", res.status, await res.text());
      return NextResponse.json({ error: "No se pudo enviar el mensaje." }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "No se pudo procesar la solicitud." }, { status: 500 });
  }
}
