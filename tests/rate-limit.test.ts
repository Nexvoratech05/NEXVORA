import assert from "node:assert/strict";
import test from "node:test";
import { getClientIp } from "../src/lib/server/rate-limit.ts";

function requestWithHeaders(headers: Record<string, string>) {
  return { headers: new Headers(headers) } as never;
}

test("rate limiting ignores forwarded headers until a trusted proxy is configured", () => {
  const request = requestWithHeaders({
    "cf-connecting-ip": "203.0.113.7",
    "x-vercel-ip": "203.0.113.8",
    "x-real-ip": "203.0.113.9",
    "x-forwarded-for": "203.0.113.10",
  });

  assert.equal(getClientIp(request), "127.0.0.1");
});

test("rate limiting accepts only the selected deployment provider header", () => {
  const request = requestWithHeaders({
    "cf-connecting-ip": "203.0.113.7",
    "x-vercel-ip": "203.0.113.8",
    "x-real-ip": "203.0.113.9",
  });

  assert.equal(getClientIp(request, "cloudflare"), "203.0.113.7");
  assert.equal(getClientIp(request, "vercel"), "203.0.113.8");
  assert.equal(getClientIp(request, "reverse-proxy"), "203.0.113.9");
});

test("reverse proxy fallback accepts a valid forwarded address and rejects malformed values", () => {
  assert.equal(
    getClientIp(requestWithHeaders({ "x-forwarded-for": "not-an-ip, 198.51.100.12" }), "reverse-proxy"),
    "198.51.100.12"
  );
  assert.equal(
    getClientIp(requestWithHeaders({ "x-forwarded-for": "<script>alert(1)</script>" }), "reverse-proxy"),
    "127.0.0.1"
  );
});
