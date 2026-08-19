// Seeds the database with Okinawa Coffee's real menu, stores, and rewards.
// Run with: npm run seed  (after migrations have been applied)

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const CATEGORIES = [
  { name: 'Signature Coffee Series', sortOrder: 1 },
  { name: 'Coffee Series', sortOrder: 2 },
  { name: 'Non-Coffee Series', sortOrder: 3 },
  { name: 'Sourdough Sandwiches', sortOrder: 4 },
  { name: 'Pasta', sortOrder: 5 },
  { name: 'Soup + Sourdough Bread', sortOrder: 6 },
  { name: "Kids Meal", sortOrder: 7 },
];

// Prices and descriptions taken directly from the Okinawa Sourdough Corp. menu.
const ITEMS = {
  'Signature Coffee Series': [
    { name: 'Okinawa Seasalt Coffee Cloud', price: 13.0, desc: 'House signature — espresso topped with a seasalt milk cloud.', emoji: '☁️', signature: true, cold: true },
    { name: 'Pistachio Silk Brew', price: 13.0, desc: 'Silky pistachio-infused coffee, smooth and nutty.', emoji: '🥤', signature: true, cold: true },
    { name: 'Honey Espresso Bomb', price: 13.0, desc: 'Espresso layered with honey, served as a bold flight.', emoji: '🍯', signature: true, cold: false },
    { name: 'Durian Crown Cap', price: 13.0, desc: 'Cappuccino crowned with a rich durian foam cap.', emoji: '👑', signature: true, cold: false },
    { name: "Seasalt Autumn's Love", price: 13.0, desc: 'A seasonal seasalt blend, warm and comforting.', emoji: '🍂', signature: true, cold: true },
  ],
  'Coffee Series': [
    { name: 'Espresso', price: 6.0, desc: 'Single shot, hot or iced.', emoji: '☕', cold: true },
    { name: 'Black', price: 9.0, desc: 'Classic black coffee, hot or iced.', emoji: '☕', cold: true },
    { name: 'White', price: 11.0, desc: 'Coffee with steamed milk, hot or iced.', emoji: '☕', cold: true },
    { name: 'Mocha', price: 13.0, desc: 'Espresso, steamed milk, and chocolate.', emoji: '☕', cold: true },
    { name: 'Green Tea Cafe Latte', price: 13.0, desc: 'Espresso layered with green tea latte.', emoji: '🍵', cold: true },
    { name: 'Orange Black', price: 13.0, desc: 'Black coffee with a bright citrus twist.', emoji: '🍊', cold: false },
  ],
  'Non-Coffee Series': [
    { name: 'Chocolate', price: 12.0, desc: 'Rich chocolate, hot or iced.', emoji: '🍫', cold: true },
    { name: 'Matcha Latte', price: 12.0, desc: 'Ceremonial matcha with steamed milk, hot or iced.', emoji: '🍵', cold: true },
    { name: 'Babycino', price: 7.0, desc: 'Steamed milk foam, no coffee — a kids favourite.', emoji: '🥛', cold: false },
    { name: 'Lemon Tea', price: 8.0, desc: 'Brewed tea with fresh lemon, hot or iced.', emoji: '🍋', cold: true },
    { name: 'Honey Lemon', price: 8.0, desc: 'Honey and fresh lemon, hot or iced.', emoji: '🍋', cold: true },
    { name: 'Pure Honey', price: 8.0, desc: 'Warm honey drink, hot or iced.', emoji: '🍯', cold: true },
    { name: 'Fukamushi', price: 8.0, desc: 'Deep-steamed Japanese green tea, hot or iced.', emoji: '🍵', cold: true },
    { name: 'Gemmaicha', price: 8.0, desc: 'Green tea blended with roasted brown rice.', emoji: '🍵', cold: true },
    { name: 'Tea (Chamomile Flower / English Breakfast)', price: 8.0, desc: 'Choice of chamomile flower or English breakfast tea.', emoji: '🫖', cold: true },
  ],
  'Sourdough Sandwiches': [
    { name: 'Avocado Berry Sourdough', price: 18.0, desc: 'Creamy avocado, juicy seasonal berries, edamame and house spread on crisp toasted sourdough.', emoji: '🥑', custom: false },
    { name: 'Smoke Salmon Sourdough', price: 18.0, desc: 'Silky smoked salmon layered with cream cheese, sautéed greens, radish and fresh herbs on golden sourdough.', emoji: '🐟', custom: false },
    { name: 'Ham & Apple Cream Cheese Sourdough', price: 16.0, desc: 'Savoury ham and homemade apple cream cheese served with juicy tomatoes on warm toasted sourdough.', emoji: '🥪', custom: false },
    { name: 'Yuzu Garden Chicken Sourdough', price: 16.0, desc: 'Tender grilled chicken breast with bright yuzu sauce layered on crisp toasted sourdough.', emoji: '🍗', custom: false },
    { name: 'Smoky Duck Velvet Sourdough', price: 18.0, desc: 'Smoky duck breast with creamy avocado & yogurt cream cheese on golden sourdough.', emoji: '🦆', custom: false },
    { name: 'Golden Balsamic Sourdough', price: 7.0, desc: 'Warm toasted sourdough served with a rich balsamic and olive oil dip.', emoji: '🍞', custom: false },
    { name: 'American Breakfast', price: 20.0, desc: 'A hearty breakfast featuring egg of your choice, chicken ham, sautéed potatoes, baked beans, fresh salad & toasted sourdough bread.', emoji: '🍳', custom: false },
    { name: 'Shakshuka', price: 15.0, desc: 'Warm toasted sourdough served with rich, spiced tomato shakshuka.', emoji: '🍅', custom: false },
  ],
  'Pasta': [
    { name: 'Bolognese Pasta', price: 18.0, desc: 'Rich bolognese pasta with tender chicken cubes, full of savoury flavour.', emoji: '🍝', custom: false },
    { name: 'Carbonara Pasta', price: 18.0, desc: 'Creamy carbonara pasta with tender chicken cubes and a smooth cheesy finish.', emoji: '🍝', custom: false },
    { name: 'Pesto Pasta', price: 18.0, desc: 'Fresh basil pesto pasta with tender chicken cubes and a fragrant herbal touch.', emoji: '🍝', custom: false },
  ],
  'Soup + Sourdough Bread': [
    { name: 'Mushroom Soup', price: 13.0, desc: 'Creamy mushroom soup with deep earthy flavour, served with warm sourdough bread.', emoji: '🍄', custom: false },
    { name: 'Roasted Tomato Soup', price: 13.0, desc: 'Smooth roasted tomato soup with a rich, comforting taste, paired with sourdough bread.', emoji: '🍅', custom: false },
    { name: "Chef's Daily Soup", price: 13.0, desc: "A warm daily special crafted by our chef, served with freshly toasted sourdough bread.", emoji: '🍲', custom: false },
  ],
  'Kids Meal': [
    { name: "Okinawa Kid's Meal", price: 13.0, desc: 'Bolognese pasta paired with chicken nugget & a drink.', emoji: '🧒', custom: false },
    { name: 'Kid\'s Meal 2', price: 13.0, desc: 'Chicken nuggets paired with smooth scrambled egg, with a drink.', emoji: '🧒', custom: false },
  ],
};

const STORES = [
  { name: 'Okinawa Coffee – Bandar Sunway', address: 'Jalan PJS 11/6, Bandar Sunway, Selangor', hours: '8:00am – 10:00pm', latitude: 3.0655, longitude: 101.6076 },
  { name: 'Okinawa Coffee – Puchong IOI Mall', address: 'IOI Mall, Bandar Puchong Jaya, Selangor', hours: '10:00am – 10:00pm', latitude: 3.0316, longitude: 101.6169 },
  { name: 'Okinawa Coffee – Balakong', address: 'Jalan Balakong Jaya, Selangor', hours: '7:30am – 9:00pm', latitude: 3.0499, longitude: 101.7398 },
];

const REWARDS = [
  { name: 'Free Regular Drink', costType: 'STAMP', costValue: 8 },
  { name: 'RM5 Off Your Order', costType: 'POINTS', costValue: 200 },
  { name: 'Free Sourdough Toast', costType: 'POINTS', costValue: 150 },
  { name: 'RM10 Off Your Order', costType: 'POINTS', costValue: 380 },
];

async function main() {
  console.log('Seeding Okinawa Coffee database...');

  for (const cat of CATEGORIES) {
    const category = await prisma.menuCategory.upsert({
      where: { name: cat.name },
      update: { sortOrder: cat.sortOrder },
      create: cat,
    });

    const items = ITEMS[cat.name] || [];
    for (const item of items) {
      const existing = await prisma.menuItem.findFirst({
        where: { name: item.name, categoryId: category.id },
      });
      const data = {
        categoryId: category.id,
        name: item.name,
        description: item.desc,
        price: item.price,
        imageEmoji: item.emoji,
        isSignature: !!item.signature,
        isColdOption: !!item.cold,
        customizable: item.custom === false ? false : true,
      };
      if (existing) {
        await prisma.menuItem.update({ where: { id: existing.id }, data });
      } else {
        await prisma.menuItem.create({ data });
      }
    }
  }

  for (const store of STORES) {
    const existing = await prisma.store.findFirst({ where: { name: store.name } });
    if (!existing) await prisma.store.create({ data: store });
  }

  for (const reward of REWARDS) {
    const existing = await prisma.reward.findFirst({ where: { name: reward.name } });
    if (!existing) await prisma.reward.create({ data: reward });
  }

  console.log('Seed complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
