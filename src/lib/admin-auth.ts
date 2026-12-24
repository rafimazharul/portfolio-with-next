import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "rafi_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function getAdminPasswordHash(): string {
  return (process.env.ADMIN_PASSWORD_HASH ?? "").trim();
}

function getLegacyAdminPassword(): string {
  return (process.env.ADMIN_PASSWORD ?? "").trim();
}

function getSessionSecret(): string {
  const explicit = (process.env.ADMIN_SESSION_SECRET ?? "").trim();
  if (explicit) return explicit;
  const fallbackSeed = getAdminPasswordHash() || getLegacyAdminPassword();
  return fallbackSeed
    ? crypto.createHash("sha256").update(`session:${fallbackSeed}`).digest("hex")
    : "";
}

export function isAdminConfigured(): boolean {
  return Boolean(getAdminPasswordHash() || getLegacyAdminPassword());
}

function safeEqual(a: string, b: string): boolean {
  const aBuf = Buffer.from(a, "utf8");
  const bBuf = Buffer.from(b, "utf8");
  if (aBuf.length !== bBuf.length) return false;
  return crypto.timingSafeEqual(aBuf, bBuf);
}

function safeEqualHex(aHex: string, bHex: string): boolean {
  if (aHex.length !== bHex.length) return false;
  try {
    const aBuf = Buffer.from(aHex, "hex");
    const bBuf = Buffer.from(bHex, "hex");
    if (aBuf.length !== bBuf.length) return false;
    return crypto.timingSafeEqual(aBuf, bBuf);
  } catch {
    return false;
  }
}

export function verifyAdminPassword(input: string): boolean {
  const password = input.trim();
  if (!password) return false;

  const rawStored = getAdminPasswordHash() || getLegacyAdminPassword();
  if (!rawStored) return false;

  // Strip accidental surrounding quotes
  const stored = rawStored.replace(/^["']|["']$/g, "");

  if (stored.startsWith("scrypt:") || stored.startsWith("sha256:") || getAdminPasswordHash()) {
    const parts = stored.split(":");

    if (parts.length === 3 && parts[0] === "scrypt") {
      const [, salt, expectedHex] = parts;
      const derivedHex = crypto.scryptSync(password, salt, 64).toString("hex");
      return safeEqualHex(derivedHex, expectedHex);
    }

    if (parts.length === 2 && parts[0] === "sha256") {
      const expectedHex = parts[1];
      const derivedHex = crypto.createHash("sha256").update(password).digest("hex");
      return safeEqualHex(derivedHex, expectedHex);
    }

    if (parts.length === 2) {
      const [salt, expectedHex] = parts;
      const derivedHex = crypto.scryptSync(password, salt, 64).toString("hex");
      return safeEqualHex(derivedHex, expectedHex);
    }

    return false;
  }

  return safeEqual(password, stored);
}

function signPayload(payload: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(payload).digest("base64url");
}

export function createSessionToken(): string | null {
  const secret = getSessionSecret();
  if (!secret) return null;
  const exp = Date.now() + SESSION_TTL_MS;
  const nonce = crypto.randomBytes(12).toString("base64url");
  const payload = `${exp}.${nonce}`;
  const sig = signPayload(payload, secret);
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const secret = getSessionSecret();
  if (!secret) return false;

  const parts = token.split(".");
  if (parts.length !== 3) return false;

  const [expStr, nonce, sig] = parts;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;

  const expectedSig = signPayload(`${expStr}.${nonce}`, secret);
  return safeEqual(sig, expectedSig);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function setAdminSessionCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });
}

export async function clearAdminSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
}
