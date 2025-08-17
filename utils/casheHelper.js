import { cache } from "../config/cache.js";

export const cacheMiddleware = (keyBuilder) => (req, res, next) => {
  const key = keyBuilder(req);
  const hit = cache.get(key);
  if (hit) return res.json(hit);
  const json = res.json.bind(res);
  res.json = (body) => {
    cache.set(key, body);
    return json(body);
  };
  next();
};

export const clearCacheByPrefix = (prefix) => {
  cache.keys().forEach((k) => k.startsWith(prefix) && cache.del(k));
};
