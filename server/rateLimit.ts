interface RateLimitWindow {
  count: number;
  resetsAt: number;
}

interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
}

const windows = new Map<string, RateLimitWindow>();
const maxTrackedKeys = 2000;

export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number,
): RateLimitResult {
  const now = Date.now();
  const current = windows.get(key);

  if (current && current.resetsAt > now) {
    if (current.count >= limit) {
      return {
        allowed: false,
        retryAfterSeconds: Math.max(1, Math.ceil((current.resetsAt - now) / 1000)),
      };
    }

    current.count += 1;
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (windows.size >= maxTrackedKeys) {
    for (const [storedKey, entry] of windows) {
      if (entry.resetsAt <= now) {
        windows.delete(storedKey);
      }
    }

    if (windows.size >= maxTrackedKeys) {
      return { allowed: false, retryAfterSeconds: Math.ceil(windowMs / 1000) };
    }
  }

  windows.set(key, { count: 1, resetsAt: now + windowMs });
  return { allowed: true, retryAfterSeconds: 0 };
}
