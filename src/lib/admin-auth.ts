import { cookies } from "next/headers";
import { connection } from "next/server";

export const ADMIN_COOKIE_NAME = "ht_admin_session";

function getSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error("ADMIN_SESSION_SECRET must be set (at least 16 chars).");
  }
  return secret;
}

function toHex(bytes: ArrayBuffer): string {
  return Array.from(new Uint8Array(bytes))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function signPayload(payload: string, secret: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payload));
  return toHex(sig);
}

export async function createAdminSessionToken(): Promise<string> {
  const secret = getSecret();
  const exp = Date.now() + 1000 * 60 * 60 * 24 * 7;
  const payload = `admin:${exp}`;
  const sig = await signPayload(payload, secret);
  return Buffer.from(`${payload}.${sig}`).toString("base64url");
}

export async function verifyAdminSessionToken(
  token: string | undefined | null
): Promise<boolean> {
  if (!token) return false;
  try {
    const secret = getSecret();
    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const dotIdx = decoded.lastIndexOf(".");
    if (dotIdx <= 0) return false;

    const payload = decoded.slice(0, dotIdx);
    const sig = decoded.slice(dotIdx + 1);
    const [role, expStr] = payload.split(":");
    const exp = Number(expStr);

    if (role !== "admin" || !Number.isFinite(exp) || Date.now() > exp) {
      return false;
    }

    const expectedSig = await signPayload(payload, secret);
    return timingSafeEqual(sig, expectedSig);
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  await connection(); // opt into request-time before Date.now() is read
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}