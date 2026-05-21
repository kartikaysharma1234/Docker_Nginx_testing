export const toStartOfDay = (input: Date): Date => {
  const date = new Date(input);
  date.setHours(0, 0, 0, 0);
  return date;
};

export const toEndOfDay = (input: Date): Date => {
  const date = new Date(input);
  date.setHours(23, 59, 59, 999);
  return date;
};

export const formatMonthLabel = (year: number, month: number): string => {
  return `${year}-${String(month).padStart(2, '0')}`;
};

