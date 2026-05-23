const defaultPageSize = Number(process.env.REACT_APP_DEFAULT_PAGE_SIZE ?? 10);

export const appConfig = {
  appName: 'Mini Expense Tracker',
  apiBaseUrl: process.env.REACT_APP_API_BASE_URL ?? 'http://localhost:8000',
  defaultPageSize: Number.isNaN(defaultPageSize) ? 10 : defaultPageSize
} as const;

