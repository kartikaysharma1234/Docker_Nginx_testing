export const getEnv = (key: string, fallback?: string): string => {
  const value = process.env[key];

  if (value === undefined || value === '') {
    if (fallback !== undefined) {
      return fallback;
    }

    throw new Error(`Missing required environment variable: ${key}`);
  }

  return value;
};

export const getNumberEnv = (key: string, fallback?: number): number => {
  const rawValue = process.env[key];

  if (rawValue === undefined || rawValue === '') {
    if (fallback !== undefined) {
      return fallback;
    }

    throw new Error(`Missing required numeric environment variable: ${key}`);
  }

  const parsed = Number(rawValue);

  if (Number.isNaN(parsed)) {
    throw new Error(`Environment variable ${key} must be a number`);
  }

  return parsed;
};

export const getBooleanEnv = (key: string, fallback = false): boolean => {
  const rawValue = process.env[key];

  if (rawValue === undefined || rawValue === '') {
    return fallback;
  }

  return ['true', '1', 'yes', 'y'].includes(rawValue.toLowerCase());
};

