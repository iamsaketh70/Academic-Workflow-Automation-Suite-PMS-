let redis = null;

const connectRedis = () => {
  try {
    const Redis = require('ioredis');
    redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', {
      maxRetriesPerRequest: 1,
      retryStrategy(times) {
        if (times > 2) return null;
        return Math.min(times * 100, 1000);
      },
      lazyConnect: true,
      connectTimeout: 3000,
      enableOfflineQueue: false,
    });

    redis.on('connect', () => console.log('Redis Connected'));
    redis.on('error', () => {});

    redis.connect().catch(() => {
      console.warn('Redis unavailable — running without cache (this is fine).');
      redis = null;
    });
  } catch {
    console.warn('Redis not installed — running without cache.');
    redis = null;
  }
};

const getRedis = () => redis;

const cacheMiddleware = (duration = 300) => async (req, res, next) => {
  if (!redis) return next();
  try {
    if (redis.status !== 'ready') return next();
    const key = `cache:${req.originalUrl}`;
    const cached = await redis.get(key);
    if (cached) return res.json(JSON.parse(cached));

    const originalJson = res.json.bind(res);
    res.json = (data) => {
      redis.setex(key, duration, JSON.stringify(data)).catch(() => {});
      return originalJson(data);
    };
  } catch {}
  next();
};

const invalidateCache = async (pattern) => {
  if (!redis) return;
  try {
    if (redis.status !== 'ready') return;
    const keys = await redis.keys(`cache:${pattern}`);
    if (keys.length > 0) await redis.del(...keys);
  } catch {}
};

module.exports = { connectRedis, getRedis, cacheMiddleware, invalidateCache };
