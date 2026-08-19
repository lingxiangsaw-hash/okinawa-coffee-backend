// Mirrors backend/src/utils/pricing.js so the app can show live prices while
// customizing a drink, without a network round-trip. The backend recalculates
// this independently and authoritatively when the order is actually placed —
// if you change prices here, change them there too.

const SIZE_SURCHARGE = { Regular: 0, Large: 1.0 };
const MILK_SURCHARGE = { 'Full Cream': 0, Oat: 2.0, 'Fresh Low-Fat': 0, Skim: 0 };
export const ADDON_PRICES = {
  'Extra Espresso Shot': 2.0,
  Pearls: 1.5,
  'Grass Jelly': 1.5,
  'Extra Cheese Foam': 2.5,
};
export const DELIVERY_FEE = 4.9;

export function calculateUnitPrice(menuItem, customization = {}) {
  const base = Number(menuItem.price);
  if (!menuItem.customizable) return base;

  const size = SIZE_SURCHARGE[customization.size] ?? 0;
  const milk = MILK_SURCHARGE[customization.milk] ?? 0;
  const addons = (customization.addons || []).reduce((sum, name) => sum + (ADDON_PRICES[name] || 0), 0);

  return round2(base + size + milk + addons);
}

export function round2(n) {
  return Math.round(n * 100) / 100;
}

export function formatMYR(n) {
  return `RM${Number(n).toFixed(2)}`;
}
