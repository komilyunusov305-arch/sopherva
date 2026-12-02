const headers = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains"
};

exports.handler = async (event) => {
  if (event.httpMethod !== "GET") {
    return { statusCode: 405, headers: { ...headers, Allow: "GET" }, body: JSON.stringify({ error: "Method not allowed." }) };
  }

  const siteKey = process.env.TURNSTILE_SITE_KEY;
  if (!siteKey) {
    return { statusCode: 503, headers, body: JSON.stringify({ error: "Secure verification is not configured." }) };
  }

  return { statusCode: 200, headers, body: JSON.stringify({ siteKey }) };
};
