/**
 * Simple in-memory cache for stats
 * key: filter (daily / monthly)
 */
const cache = new Map();

export function getCache(key) {
  const cached = cache.get(key);
  if (!cached) return null;

  // expired?
  if (Date.now() > cached.expiredAt) {
    cache.delete(key);
    return null;
  }

  return cached.data;
}

export function setCache(key, data, ttlMs) {
  cache.set(key, {
    data,
    expiredAt: Date.now() + ttlMs,
  });
}
