export const FALLBACK_IMAGE = './placeholdrer.webp';

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
export const formatPrice = (cents) => currency.format(cents / 100);
