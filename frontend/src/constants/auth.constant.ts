export const AUTH_TOKEN_STORAGE_KEY = 'mini_expense_tracker_token';
export const AUTH_USER_STORAGE_KEY = 'mini_expense_tracker_user';

export const USER_ROLES = ['user', 'admin'] as const;

export type UserRole = (typeof USER_ROLES)[number];

