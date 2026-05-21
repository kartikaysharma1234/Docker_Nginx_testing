import type { CookieOptions } from 'express';

import { isProduction } from '../config';

export const getDefaultCookieOptions = (): CookieOptions => ({
  httpOnly: true,
  sameSite: 'lax',
  secure: isProduction
});

