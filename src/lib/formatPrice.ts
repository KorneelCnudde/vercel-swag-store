/** Formats an API price in cents as currency: 2800 → "$28.00". */
export const formatPrice = (cents: number, currency = 'USD') =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(cents / 100);
