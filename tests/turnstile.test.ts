import assert from "node:assert/strict";
import test from "node:test";
import { verifyTurnstile } from "../src/lib/server/turnstile.ts";

const originalFetch = globalThis.fetch;
const originalSecret = process.env.TURNSTILE_SECRET_KEY;

function setSecret() {
  process.env.TURNSTILE_SECRET_KEY = "test-secret-not-a-production-credential";
}

test("rejects a missing Turnstile token when server verification is configured", async () => {
  setSecret();
  assert.deepEqual(await verifyTurnstile(), { success: false, error: "Missing Turnstile verification token" });
});

test("rejects invalid and expired Turnstile tokens returned by Cloudflare", async () => {
  setSecret();
  globalThis.fetch = async () => new Response(JSON.stringify({ success: false, "error-codes": ["invalid-input-response"] }));
  assert.deepEqual(await verifyTurnstile("invalid-token"), { success: false, error: "invalid-input-response" });
  globalThis.fetch = async () => new Response(JSON.stringify({ success: false, "error-codes": ["timeout-or-duplicate"] }));
  assert.deepEqual(await verifyTurnstile("expired-token"), { success: false, error: "timeout-or-duplicate" });
});

test("accepts a valid Turnstile token returned by Cloudflare", async () => {
  setSecret();
  globalThis.fetch = async () => new Response(JSON.stringify({ success: true }));
  assert.deepEqual(await verifyTurnstile("valid-test-token", "203.0.113.10"), { success: true, error: undefined });
});

test.after(() => {
  globalThis.fetch = originalFetch;
  if (originalSecret === undefined) delete process.env.TURNSTILE_SECRET_KEY;
  else process.env.TURNSTILE_SECRET_KEY = originalSecret;
});
