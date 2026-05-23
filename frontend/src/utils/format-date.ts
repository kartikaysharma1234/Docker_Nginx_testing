export const formatDate = (value?: string | Date): string => {
  if (!value) {
    return 'N/A';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'N/A';
  }

  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(date);
};

export const formatMonth = (monthLabel: string): string => {
  const [year, month] = monthLabel.split('-').map(Number);

  if (!year || !month) {
    return monthLabel;
  }

  return new Intl.DateTimeFormat('en-IN', {
    month: 'short',
    year: 'numeric'
  }).format(new Date(year, month - 1, 1));
};

