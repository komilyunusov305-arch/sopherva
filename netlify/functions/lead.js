const { createHash } = require("node:crypto");

const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT = 5;
const MAX_RATE_ENTRIES = 2000;
const MAX_BODY_BYTES = 12 * 1024;
const rateLimits = new Map();
const responseHeaders = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains"
};

function respond(statusCode, payload) {
  return { statusCode, headers: responseHeaders, body: JSON.stringify(payload) };
}

function getAllowedOrigins() {
  const origins = [
    "https://sopherva.netlify.app",
    process.env.URL,
    process.env.DEPLOY_PRIME_URL,
    process.env.DEPLOY_URL
  ].filter(Boolean);

  if (process.env.CONTEXT === "dev") origins.push("http://localhost:8888");

  return new Set(origins.map((origin) => {
    try {
      return new URL(origin).origin;
    } catch {
      return "";
    }
  }).filter(Boolean));
}

function isAllowedOrigin(event) {
  const origin = event.headers && (event.headers.origin || event.headers.Origin);
  if (!origin) return false;
  try {
    return getAllowedOrigins().has(new URL(origin).origin);
  } catch {
    return false;
  }
}

function isRateLimited(ip) {
  const now = Date.now();
  const key = createHash("sha256").update(ip || "unknown").digest("hex");
  let entry = rateLimits.get(key);

  if (entry && now >= entry.expiresAt) {
    rateLimits.delete(key);
    entry = undefined;
  }
  if (entry && entry.count >= RATE_LIMIT) return true;

  if (!entry && rateLimits.size >= MAX_RATE_ENTRIES) {
    for (const [storedKey, storedEntry] of rateLimits) {
      if (now >= storedEntry.expiresAt) rateLimits.delete(storedKey);
    }
    if (rateLimits.size >= MAX_RATE_ENTRIES) return true;
  }

  if (entry) entry.count += 1;
  else rateLimits.set(key, { count: 1, expiresAt: now + RATE_WINDOW_MS });
  return false;
}

function decodeBody(event) {
  if (typeof event.body !== "string") return null;
  if (event.body.length > MAX_BODY_BYTES * 2) return null;

  const body = event.isBase64Encoded
    ? Buffer.from(event.body, "base64")
    : Buffer.from(event.body, "utf8");
  if (body.length > MAX_BODY_BYTES) return null;

  try {
    return JSON.parse(body.toString("utf8"));
  } catch {
    return null;
  }
}

function containsControlCharacters(value) {
  return /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(value);
}

function normalizeText(value, allowNewlines) {
  const normalized = value.normalize("NFC").replace(/\r\n?/g, "\n");
  if (containsControlCharacters(normalized)) return null;
  return (allowNewlines ? normalized.replace(/[ \t]+\n/g, "\n").trim() : normalized.replace(/\s+/g, " ").trim());
}

async function fetchWithTimeout(url, options, timeoutMs) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timeout);
  }
}

async function verifyTurnstile(token, secret, origin) {
  const body = new URLSearchParams({ secret, response: token });
  const response = await fetchWithTimeout("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body
  }, 8000);
  if (!response.ok) return false;

  const result = await response.json();
  let originHost;
  try {
    originHost = new URL(origin).hostname;
  } catch {
    return false;
  }
  return result.success === true && result.hostname === originHost;
}

function validateSubmission(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) return null;
  const expectedKeys = new Set(["name", "email", "phone", "message", "consent", "company", "turnstileToken"]);
  if (Object.keys(data).some((key) => !expectedKeys.has(key))) return null;
  if (typeof data.name !== "string" || typeof data.email !== "string" || typeof data.phone !== "string" ||
      typeof data.message !== "string" || typeof data.company !== "string" ||
      typeof data.turnstileToken !== "string" || data.consent !== true) return null;

  const name = normalizeText(data.name, false);
  const email = normalizeText(data.email, false);
  const phone = normalizeText(data.phone, false);
  const message = normalizeText(data.message, true);
  const company = normalizeText(data.company, false);
  if ([name, email, phone, message, company].some((value) => value === null)) return null;
  if (name.length < 2 || name.length > 100) return null;
  if (email.length > 254 || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))) return null;
  if (phone.length > 40 || (phone && (!/^\+?[0-9().\-\s]{7,40}$/.test(phone) ||
      phone.replace(/\D/g, "").length < 7 || phone.replace(/\D/g, "").length > 15))) return null;
  if (message.length > 3000) return null;
  if (!email && !phone) return null;
  if (data.turnstileToken.length < 1 || data.turnstileToken.length > 2048) return null;

  return { name, email, phone, message, company, token: data.turnstileToken };
}

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { ...respond(405, { error: "Method not allowed." }), headers: { ...responseHeaders, Allow: "POST" } };
  }
  if (!isAllowedOrigin(event)) return respond(403, { error: "This request could not be verified." });

  const headers = event.headers || {};
  const contentType = headers["content-type"] || headers["Content-Type"] || "";
  if (!/^application\/json(?:\s*;|$)/i.test(contentType)) {
    return respond(415, { error: "Please submit the form using the website." });
  }

  const clientIp = headers["x-nf-client-connection-ip"] || "unknown";
  if (isRateLimited(clientIp)) return respond(429, { error: "Too many inquiries have been sent. Please wait and try again." });

  const data = decodeBody(event);
  const submission = validateSubmission(data);
  if (!submission) return respond(400, { error: "Check the form details and try again." });

  if (submission.company) return respond(200, { ok: true });

  const tokenSecret = process.env.TURNSTILE_SECRET_KEY;
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!tokenSecret || !process.env.TURNSTILE_SITE_KEY || !botToken || !chatId) {
    return respond(503, { error: "We can't receive inquiries right now. Please try again later." });
  }

  let verified;
  try {
    verified = await verifyTurnstile(submission.token, tokenSecret, headers.origin || headers.Origin);
  } catch {
    return respond(503, { error: "Secure verification is temporarily unavailable. Please try again." });
  }
  if (!verified) return respond(403, { error: "Secure verification failed. Please try again." });

  const message = [
    "SOPHERVA — NEW INQUIRY",
    "",
    `Name: ${submission.name}`,
    `Email: ${submission.email || "Not provided"}`,
    `Phone: ${submission.phone || "Not provided"}`,
    "Message:",
    submission.message || "Not provided",
    "Source: Official Website"
  ].join("\n");

  try {
    const response = await fetchWithTimeout(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: message })
    }, 10000);
    if (!response.ok) return respond(502, { error: "We couldn't send your inquiry. Please try again later." });
    const result = await response.json();
    if (result.ok !== true) return respond(502, { error: "We couldn't send your inquiry. Please try again later." });
  } catch {
    return respond(502, { error: "We couldn't send your inquiry. Please try again later." });
  }

  return respond(200, { ok: true });
};
