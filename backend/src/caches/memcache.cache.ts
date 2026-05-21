export interface CacheProvider<T = unknown> {
  delete(key: string): Promise<void>;
  get(key: string): Promise<T | null>;
  set(key: string, value: T, ttlSeconds?: number): Promise<void>;
}

class InMemoryCache<T = unknown> implements CacheProvider<T> {
  private readonly store = new Map<string, { expiresAt?: number; value: T }>();

  public async get(key: string): Promise<T | null> {
    const record = this.store.get(key);

    if (!record) {
      return null;
    }

    if (record.expiresAt && record.expiresAt < Date.now()) {
      this.store.delete(key);
      return null;
    }

    return record.value;
  }

  public async set(key: string, value: T, ttlSeconds?: number): Promise<void> {
    const expiresAt = ttlSeconds ? Date.now() + ttlSeconds * 1000 : undefined;
    this.store.set(key, { expiresAt, value });
  }

  public async delete(key: string): Promise<void> {
    this.store.delete(key);
  }
}

export const memCache = new InMemoryCache();

