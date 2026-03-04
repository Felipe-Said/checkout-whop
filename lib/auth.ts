import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "admin_session";
const SECRET = process.env.ADMIN_SESSION_SECRET || "dev-secret-change-me";

function signValue(value: string): string {
  return crypto.createHmac("sha256", SECRET).update(value).digest("hex");
}

export async function createAdminSession() {
  const payload = `${Date.now()}`;
  const token = `${payload}.${signValue(payload)}`;
  cookies().set(COOKIE_NAME, token, { httpOnly: true, secure: true, sameSite: "lax", path: "/" });
}

export async function clearAdminSession() {
  cookies().delete(COOKIE_NAME);
}

export async function isAdminAuthenticated() {
  const cookie = cookies().get(COOKIE_NAME)?.value;
  if (!cookie) return false;
  const [payload, signature] = cookie.split(".");
  if (!payload || !signature) return false;
  return signValue(payload) === signature;
}

export function validateAdminCredentials(user: string, pass: string) {
  return user === process.env.ADMIN_USER && pass === process.env.ADMIN_PASS;
}
