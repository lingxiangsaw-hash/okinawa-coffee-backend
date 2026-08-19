// Server-side pricing rules. The mobile app sends *choices* (size, milk, add-ons),
// never prices — the server is the single source of truth for money, which
// prevents a tampered client from placing a cheaper order than it should.

const SIZE_SURCHARGE = { Regular: 0, Large: 1.0 };
const MILK_SURCHARGE = { 'Full Cream': 0, Oat: 2.0, 'Fresh Low-Fat': 0, Skim: 0 };
const ADDON_PRICES = {
  'Extra Espresso Shot': 2.0,
  Pearls: 1.5,
  'Grass Jelly': 1.5,
  'Extra Cheese Foam': 2.5,
};
const DELIVERY_FEE = 4.9;

/**
 * @param {object} menuItem - Prisma MenuItem row (price is a Decimal/string)
 * @param {object} customization - { size, milk, sugar, ice, addons: string[] }
 * @returns {number} unit price for one unit of this configured item
 */
function calculateUnitPrice(menuItem, customization = {}) {
  const base = Number(menuItem.price);
  if (!menuItem.customizable) return base;

  const size = SIZE_SURCHARGE.hasOwnProperty(customization.size) ? SIZE_SURCHARGE[customization.size] : 0;
  const milk = MILK_SURCHARGE.hasOwnProperty(customization.milk) ? MILK_SURCHARGE[customization.milk] : 0;
  const addons = Array.isArray(customization.addons)
    ? customization.addons.reduce((sum, name) => sum + (ADDON_PRICES[name] || 0), 0)
    : 0;

  return round2(base + size + milk + addons);
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

module.exports = { calculateUnitPrice, DELIVERY_FEE, round2 };
