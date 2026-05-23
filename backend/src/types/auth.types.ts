import type { UserRole } from '../constants/auth.constant';

export interface AuthUserContext {
  email: string;
  name: string;
  role: UserRole;
  userId: string;
}

declare global {
  // Express request augmentation intentionally uses namespace merging.
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      authUser?: AuthUserContext;
    }
  }
}
