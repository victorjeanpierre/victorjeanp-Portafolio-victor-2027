import type { VercelRequest, VercelResponse } from "@vercel/node";
import { getClientIp, getObjectBody, hasValidOrigin } from "../server/http";
import { checkRateLimit } from "../server/rateLimit";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const maxMessageLength = 5000;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Método no permitido." });
  }

  if (!hasValidOrigin(req)) {
    return res.status(403).json({ error: "No se pudo procesar la solicitud." });
  }

  const rateLimit = checkRateLimit(`contact:${getClientIp(req)}`, 3, 10 * 60 * 1000);
  if (!rateLimit.allowed) {
    res.setHeader("Retry-After", String(rateLimit.retryAfterSeconds));
    return res.status(429).json({ error: "Demasiados intentos. Espera unos minutos e inténtalo otra vez." });
  }

  const body = getObjectBody(req.body);
  if (!body) {
    return res.status(400).json({ error: "La solicitud no tiene un formato válido." });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const senderEmail = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const honeypot = typeof body.website === "string" ? body.website.trim() : "";

  if (honeypot) {
    return res.status(400).json({ error: "No se pudo procesar la solicitud." });
  }

  if (
    !name ||
    name.length > 120 ||
    !emailPattern.test(senderEmail) ||
    senderEmail.length > 254 ||
    !message ||
    message.length > maxMessageLength
  ) {
    return res.status(400).json({ error: "Revisa los datos e inténtalo nuevamente." });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const recipient = process.env.CONTACT_TO_EMAIL?.trim();
  const sender = process.env.CONTACT_FROM_EMAIL?.trim();

  if (!apiKey || !recipient || !sender) {
    console.error("Email delivery is not configured on the server.");
    return res.status(503).json({
      error: "El envío de mensajes aún no está configurado. Puedes contactarme por los canales de la izquierda.",
    });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: senderEmail,
        subject: `Nuevo mensaje del portafolio: ${name.replace(/[\r\n]/g, " ")}`,
        text: `Nombre: ${name}\nCorreo: ${senderEmail}\n\n${message}`,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      console.error(`Resend rejected an email request with status ${response.status}.`);
      return res.status(502).json({
        error: "No se pudo entregar el mensaje ahora. Inténtalo más tarde o usa otro canal de contacto.",
      });
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    const reason = error instanceof Error ? error.message : "Unknown network error";
    console.error("Resend request failed.", reason);
    return res.status(502).json({
      error: "No se pudo conectar con el servicio de correo. Inténtalo más tarde.",
    });
  } finally {
    clearTimeout(timeout);
  }
}
