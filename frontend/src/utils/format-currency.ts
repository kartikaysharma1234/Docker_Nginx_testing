export const formatCurrency = (amount = 0): string =>
  new Intl.NumberFormat('en-IN', {
    currency: 'INR',
    maximumFractionDigits: 2,
    style: 'currency'
  }).format(amount);

