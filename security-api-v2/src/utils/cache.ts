import NodeCache from 'node-cache';
import { env } from '../config/env';

const stdTTL: number = parseInt(env.NODE_CACHE_TIME, 10) || 3600;

export const cache = new NodeCache({
  stdTTL,
  checkperiod: 600,
  useClones: false
});

/**
 * Get value from cache
 */
export const getCache = async <T>(key: string): Promise<T | undefined> => {
  try {
    return cache.get<T>(key);
  } catch (error) {
    console.error('Cache get error:', error);
    return undefined;
  }
};

/**
 * Set value in cache
 */
export const setCache = async <T>(
  key: string,
  value: T,
  ttl?: number
): Promise<boolean> => {
  try {
    return cache.set(key, value, ttl || stdTTL);
  } catch (error) {
    console.error('Cache set error:', error);
    return false;
  }
};

/**
 * Delete value from cache
 */
export const deleteCache = async (key: string): Promise<number> => {
  try {
    return cache.del(key);
  } catch (error) {
    console.error('Cache delete error:', error);
    return 0;
  }
};

/**
 * Clear all cache
 */
export const clearCache = async (): Promise<void> => {
  try {
    cache.flushAll();
  } catch (error) {
    console.error('Cache clear error:', error);
  }
};

