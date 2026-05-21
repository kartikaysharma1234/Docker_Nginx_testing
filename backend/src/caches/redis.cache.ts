import type { CacheProvider } from './memcache.cache';

class RedisCachePlaceholder<T = unknown> implements CacheProvider<T> {
  public async get(_key: string): Promise<T | null> {
    return null;
  }

  public async set(_key: string, _value: T, _ttlSeconds?: number): Promise<void> {
    return undefined;
  }

  public async delete(_key: string): Promise<void> {
    return undefined;
  }
}

export const redisCache = new RedisCachePlaceholder();

