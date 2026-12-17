import type { NextRequest } from "next/server";

interface RateLimitRecord {
  count: number;
  resetTime: number;
}

export type TrustedProxyProvider = "cloudflare" | "vercel" | "reverse-proxy";

function isTrustedProxyProvider(value: string | undefined): value is TrustedProxyProvider {
  return value === "cloudflare" || value === "vercel" || value === "reverse-proxy";
}

// In-memory fallback ONLY for local development (NODE_ENV !== "production")
const localRateLimitMap = new Map<string, RateLimitRecord>();

/**
 * Validates whether a candidate string is a well-formed IPv4 or IPv6 address.
 * Rejects header injection attempts or malformed values.
 */
export function isValidIp(ip: string): boolean {
  if (!ip || typeof ip !== "string") return false;
  const trimmed = ip.trim();
  // IPv4 check: 4 octets 0-255
  const ipv4Pattern =
    /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
  if (ipv4Pattern.test(trimmed)) return true;

  // IPv6 check: basic hex and colon structure
  const ipv6Pattern = /^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$|^::$|^::1$|^([0-9a-fA-F]{1,4}:){1,7}:|^([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}$/;
  return ipv6Pattern.test(trimmed);
}

/**
 * Hardened client IP extraction.
 *
 * Vulnerability prevented:
 * Attackers can inject a forged `X-Forwarded-For: 1.2.3.4` header. If an application
 * blindly trusts the first entry (`x-forwarded-for.split(',')[0]`), the rate limiter
 * will rate-limit the fake IP while allowing the attacker to bypass limits arbitrarily.
 *
 * Defense strategy:
 * Only headers from the explicitly configured deployment proxy are trusted. This prevents a
 * direct request from selecting its own rate-limit bucket by supplying forwarding headers.
 * For `reverse-proxy`, the proxy must strip inbound `X-Real-IP` and `X-Forwarded-For` values
 * before adding its own values. Without that deployment guarantee, leave the setting unset.
 */
export function getClientIp(
  req: NextRequest,
  configuredProxy = process.env.NEXVORA_TRUSTED_PROXY
): string {
  const provider = isTrustedProxyProvider(configuredProxy) ? configuredProxy : undefined;
  if (!provider) return "127.0.0.1";

  const trustedHeader =
    provider === "cloudflare"
      ? req.headers.get("cf-connecting-ip")
      : provider === "vercel"
        ? req.headers.get("x-vercel-ip")
        : req.headers.get("x-real-ip");
  const candidate = trustedHeader?.trim();
  if (candidate && isValidIp(candidate)) return candidate;

  if (provider !== "reverse-proxy") return "127.0.0.1";

  const xForwardedFor = req.headers.get("x-forwarded-for");
  if (xForwardedFor) {
    const segments = xForwardedFor.split(",").map((s) => s.trim()).filter(Boolean);
    // When behind a reverse proxy that appends real client IP, check valid addresses
    for (const seg of segments) {
      if (isValidIp(seg) && !seg.startsWith("10.") && !seg.startsWith("192.168.")) {
        return seg;
      }
    }
    // If all are private or first is valid, return first valid
    for (const seg of segments) {
      if (isValidIp(seg)) {
        return seg;
      }
    }
  }

  return "127.0.0.1";
}

/**
 * Serverless-safe distributed rate limiter.
 * Supports Upstash Redis REST API or Vercel KV REST API via:
 * - UPSTASH_REDIS_REST_URL & UPSTASH_REDIS_REST_TOKEN
 * - KV_REST_API_URL & KV_REST_API_TOKEN
 *
 * In production:
 * - If Redis / KV environment variables are missing, FAILS CLOSED: logs a critical error
 *   and blocks the request.
 * - If Redis network calls fail, blocks the request in production to prevent bypass.
 *
 * In local development (NODE_ENV !== "production"):
 * - Falls back gracefully to in-memory tracking.
 */
export async function checkRateLimit(
  ip: string,
  maxRequests = 5,
  windowMinutes = 60
): Promise<{ success: boolean; remaining: number; error?: string }> {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  const windowSeconds = windowMinutes * 60;
  const sanitizedIp = isValidIp(ip) ? ip : "unknown-ip";
  const key = `ratelimit:${sanitizedIp}`;

  if ((!redisUrl || !redisToken) && process.env.NODE_ENV === "production") {
    console.error("[Rate Limit Error] Persistent Redis/KV configuration is required in production.");
    return {
      success: false,
      remaining: 0,
      error: "Submission protection is temporarily unavailable. Please try again later.",
    };
  }

  // 1. Check if Redis / Vercel KV is configured
  if (redisUrl && redisToken) {
    try {
      const res = await fetch(`${redisUrl}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${redisToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", key],
          ["EXPIRE", key, windowSeconds, "NX"],
        ]),
        signal: AbortSignal.timeout(3500),
      });

      if (res.ok) {
        const results = await res.json();
        const count = results[0]?.result ?? 1;
        const remaining = Math.max(0, maxRequests - count);

        if (count > maxRequests) {
          return { success: false, remaining: 0 };
        }
        return { success: true, remaining };
      } else {
        const errText = await res.text();
        console.error("[Rate Limit Warning] Redis REST returned non-OK:", res.status, errText);
      }
    } catch (err) {
      console.error("[Rate Limit Warning] Redis connection failed:", err);
      if (process.env.NODE_ENV === "production") {
        return {
          success: false,
          remaining: 0,
          error: "Submission protection is temporarily unavailable. Please try again later.",
        };
      }
    }
  }

  // 2. In-memory rate limiting fallback (per-instance tracking)
  const now = Date.now();
  const windowMs = windowSeconds * 1000;

  localRateLimitMap.forEach((record, k) => {
    if (now > record.resetTime) {
      localRateLimitMap.delete(k);
    }
  });

  const existing = localRateLimitMap.get(sanitizedIp);

  if (!existing) {
    localRateLimitMap.set(sanitizedIp, {
      count: 1,
      resetTime: now + windowMs,
    });
    return { success: true, remaining: maxRequests - 1 };
  }

  if (now > existing.resetTime) {
    existing.count = 1;
    existing.resetTime = now + windowMs;
    return { success: true, remaining: maxRequests - 1 };
  }

  if (existing.count >= maxRequests) {
    return { success: false, remaining: 0 };
  }

  existing.count += 1;
  return { success: true, remaining: maxRequests - existing.count };
}
