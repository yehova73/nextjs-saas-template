import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const policies = {
  signIn: { limit: 10, window: "15 m", windowMs: 15 * 60 * 1000 },
  magicLink: { limit: 5, window: "15 m", windowMs: 15 * 60 * 1000 },
  signUp: { limit: 5, window: "1 h", windowMs: 60 * 60 * 1000 },
  passwordReset: { limit: 5, window: "1 h", windowMs: 60 * 60 * 1000 },
  changeEmail: { limit: 3, window: "1 h", windowMs: 60 * 60 * 1000 },
} as const;

type RateLimitAction = keyof typeof policies;

const localBuckets = new Map<string, { count: number; resetAt: number }>();
const limiters = new Map<RateLimitAction, Ratelimit>();
let redis: Redis | undefined;

export async function getRequestClientIp(): Promise<string> {
  const requestHeaders = await headers();
  const forwardedFor = requestHeaders.get("x-forwarded-for");
  const firstForwardedAddress = forwardedFor?.split(",")[0]?.trim();

  return (
    firstForwardedAddress ||
    requestHeaders.get("x-real-ip")?.trim() ||
    "unknown"
  );
}

function hashIdentifier(identifier: string): string {
  return createHash("sha256")
    .update(identifier.trim().toLowerCase())
    .digest("hex");
}

function getLimiter(action: RateLimitAction): Ratelimit {
  const cachedLimiter = limiters.get(action);
  if (cachedLimiter) return cachedLimiter;

  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) {
    throw new Error("Upstash Redis rate-limit configuration is missing.");
  }

  redis ??= new Redis({ url, token });
  const policy = policies[action];
  const limiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(policy.limit, policy.window),
    prefix: `auth:${action}`,
  });
  limiters.set(action, limiter);
  return limiter;
}

function isAllowedLocally(
  action: RateLimitAction,
  identifier: string,
): boolean {
  const now = Date.now();
  for (const [key, bucket] of localBuckets) {
    if (bucket.resetAt <= now) localBuckets.delete(key);
  }

  const key = `${action}:${hashIdentifier(identifier)}`;
  const bucket = localBuckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    localBuckets.set(key, {
      count: 1,
      resetAt: now + policies[action].windowMs,
    });
    return true;
  }
  if (bucket.count >= policies[action].limit) return false;

  bucket.count += 1;
  return true;
}

export async function isRateLimitAllowed(
  action: RateLimitAction,
  identifiers: string[],
): Promise<boolean> {
  const uniqueIdentifiers = [
    ...new Set(identifiers.map((value) => value.trim()).filter(Boolean)),
  ];
  if (!uniqueIdentifiers.length) {
    throw new Error("At least one rate-limit identifier is required.");
  }

  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (url && token) {
    const limiter = getLimiter(action);
    const results = await Promise.all(
      uniqueIdentifiers.map((identifier) =>
        limiter.limit(hashIdentifier(identifier)),
      ),
    );
    return results.every((result) => result.success);
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("Configure Upstash Redis before deploying auth endpoints.");
  }

  return uniqueIdentifiers
    .map((identifier) => isAllowedLocally(action, identifier))
    .every(Boolean);
}
