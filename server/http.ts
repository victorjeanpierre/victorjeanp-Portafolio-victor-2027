import type { VercelRequest } from "@vercel/node";

export function getObjectBody(body: unknown): Record<string, unknown> | null {
  let value = body;

  if (typeof value === "string") {
    try {
      value = JSON.parse(value) as unknown;
    } catch {
      return null;
    }
  }

  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return null;
  }

  return value as Record<string, unknown>;
}

export function getClientIp(request: VercelRequest): string {
  const forwardedIp = request.headers["x-real-ip"];
  return typeof forwardedIp === "string" && forwardedIp.trim()
    ? forwardedIp.trim()
    : "unknown";
}

export function hasValidOrigin(request: VercelRequest): boolean {
  const origin = request.headers.origin;
  const host = request.headers.host;

  if (typeof origin !== "string" || typeof host !== "string") {
    return true;
  }

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
