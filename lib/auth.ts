import crypto from "crypto";

function getSecret(): string {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) throw new Error("ADMIN_SECRET is not set.");
  return secret;
}

export function verifyToken(token: string): boolean {
  try {
    const secret = getSecret();
    const decoded = Buffer.from(token, "base64").toString("utf-8");
    const parts = decoded.split(":");
    if (parts.length !== 3) return false;

    const [username, expiry, hmac] = parts;
    if (Date.now() > parseInt(expiry)) return false;

    const expectedHmac = crypto
      .createHmac("sha256", secret)
      .update(`${username}:${expiry}`)
      .digest("hex");

    return crypto.timingSafeEqual(Buffer.from(hmac), Buffer.from(expectedHmac));
  } catch {
    return false;
  }
}

export function generateToken(username: string): string {
  const secret = getSecret();
  const expiry = Date.now() + 3600000; // 1 hour
  const payload = `${username}:${expiry}`;
  const hmac = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return Buffer.from(`${payload}:${hmac}`).toString("base64");
}
