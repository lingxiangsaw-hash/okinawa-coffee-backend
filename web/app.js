(function () {
  'use strict';

  const root = document.getElementById('app');
  const TOKEN_KEY = 'okinawa_token';

  // ---------------------------------------------------------------------
  // Fallback menu — shown when the backend isn't reachable yet, so the app
  // is still browsable before you've deployed anything. Once API_BASE_URL
  // (see config.js) points at a real backend, this is never used — the
  // real menu from your database takes over automatically.
  // ---------------------------------------------------------------------
  const FALLBACK_CATEGORIES = [
    { id: 'fb-cat-1', name: 'Signature Coffee Series', items: [
      { id: 'fb-1', name: 'Okinawa Seasalt Coffee Cloud', description: 'House signature — espresso topped with a seasalt milk cloud.', price: 13.0, imageEmoji: '☁️', isSignature: true, isColdOption: true, customizable: true },
      { id: 'fb-2', name: 'Pistachio Silk Brew', description: 'Silky pistachio-infused coffee, smooth and nutty.', price: 13.0, imageEmoji: '🥤', isSignature: true, isColdOption: true, customizable: true },
      { id: 'fb-3', name: 'Honey Espresso Bomb', description: 'Espresso layered with honey, served as a bold flight.', price: 13.0, imageEmoji: '🍯', isSignature: true, isColdOption: false, customizable: true },
      { id: 'fb-4', name: 'Durian Crown Cap', description: 'Cappuccino crowned with a rich durian foam cap.', price: 13.0, imageEmoji: '👑', isSignature: true, isColdOption: false, customizable: true },
      { id: 'fb-5', name: "Seasalt Autumn's Love", description: 'A seasonal seasalt blend, warm and comforting.', price: 13.0, imageEmoji: '🍂', isSignature: true, isColdOption: true, customizable: true },
    ]},
    { id: 'fb-cat-2', name: 'Coffee Series', items: [
      { id: 'fb-6', name: 'Espresso', description: 'Single shot, hot or iced.', price: 6.0, imageEmoji: '☕', isColdOption: true, customizable: true },
      { id: 'fb-7', name: 'Black', description: 'Classic black coffee, hot or iced.', price: 9.0, imageEmoji: '☕', isColdOption: true, customizable: true },
      { id: 'fb-8', name: 'White', description: 'Coffee with steamed milk, hot or iced.', price: 11.0, imageEmoji: '☕', isColdOption: true, customizable: true },
      { id: 'fb-9', name: 'Mocha', description: 'Espresso, steamed milk, and chocolate.', price: 13.0, imageEmoji: '☕', isColdOption: true, customizable: true },
      { id: 'fb-10', name: 'Green Tea Cafe Latte', description: 'Espresso layered with green tea latte.', price: 13.0, imageEmoji: '🍵', isColdOption: true, customizable: true },
      { id: 'fb-11', name: 'Orange Black', description: 'Black coffee with a bright citrus twist.', price: 13.0, imageEmoji: '🍊', isColdOption: false, customizable: true },
    ]},
    { id: 'fb-cat-3', name: 'Non-Coffee Series', items: [
      { id: 'fb-12', name: 'Chocolate', description: 'Rich chocolate, hot or iced.', price: 12.0, imageEmoji: '🍫', isColdOption: true, customizable: true },
      { id: 'fb-13', name: 'Matcha Latte', description: 'Ceremonial matcha with steamed milk, hot or iced.', price: 12.0, imageEmoji: '🍵', isColdOption: true, customizable: true },
      { id: 'fb-14', name: 'Babycino', description: 'Steamed milk foam, no coffee — a kids favourite.', price: 7.0, imageEmoji: '🥛', isColdOption: false, customizable: true },
      { id: 'fb-15', name: 'Lemon Tea', description: 'Brewed tea with fresh lemon, hot or iced.', price: 8.0, imageEmoji: '🍋', isColdOption: true, customizable: true },
      { id: 'fb-16', name: 'Honey Lemon', description: 'Honey and fresh lemon, hot or iced.', price: 8.0, imageEmoji: '🍋', isColdOption: true, customizable: true },
      { id: 'fb-17', name: 'Pure Honey', description: 'Warm honey drink, hot or iced.', price: 8.0, imageEmoji: '🍯', isColdOption: true, customizable: true },
      { id: 'fb-18', name: 'Fukamushi', description: 'Deep-steamed Japanese green tea, hot or iced.', price: 8.0, imageEmoji: '🍵', isColdOption: true, customizable: true },
      { id: 'fb-19', name: 'Gemmaicha', description: 'Green tea blended with roasted brown rice.', price: 8.0, imageEmoji: '🍵', isColdOption: true, customizable: true },
      { id: 'fb-20', name: 'Tea (Chamomile Flower / English Breakfast)', description: 'Choice of chamomile flower or English breakfast tea.', price: 8.0, imageEmoji: '🫖', isColdOption: true, customizable: true },
    ]},
    { id: 'fb-cat-4', name: 'Sourdough Sandwiches', items: [
      { id: 'fb-21', name: 'Avocado Berry Sourdough', description: 'Creamy avocado, juicy seasonal berries, edamame and house spread on crisp toasted sourdough.', price: 18.0, imageEmoji: '🥑', customizable: false },
      { id: 'fb-22', name: 'Smoke Salmon Sourdough', description: 'Silky smoked salmon layered with cream cheese, sautéed greens, radish and fresh herbs on golden sourdough.', price: 18.0, imageEmoji: '🐟', customizable: false },
      { id: 'fb-23', name: 'Ham & Apple Cream Cheese Sourdough', description: 'Savoury ham and homemade apple cream cheese served with juicy tomatoes on warm toasted sourdough.', price: 16.0, imageEmoji: '🥪', customizable: false },
      { id: 'fb-24', name: 'Yuzu Garden Chicken Sourdough', description: 'Tender grilled chicken breast with bright yuzu sauce layered on crisp toasted sourdough.', price: 16.0, imageEmoji: '🍗', customizable: false },
      { id: 'fb-25', name: 'Smoky Duck Velvet Sourdough', description: 'Smoky duck breast with creamy avocado & yogurt cream cheese on golden sourdough.', price: 18.0, imageEmoji: '🦆', customizable: false },
      { id: 'fb-26', name: 'Golden Balsamic Sourdough', description: 'Warm toasted sourdough served with a rich balsamic and olive oil dip.', price: 7.0, imageEmoji: '🍞', customizable: false },
      { id: 'fb-27', name: 'American Breakfast', description: 'A hearty breakfast featuring egg of your choice, chicken ham, sautéed potatoes, baked beans, fresh salad & toasted sourdough bread.', price: 20.0, imageEmoji: '🍳', customizable: false },
      { id: 'fb-28', name: 'Shakshuka', description: 'Warm toasted sourdough served with rich, spiced tomato shakshuka.', price: 15.0, imageEmoji: '🍅', customizable: false },
    ]},
    { id: 'fb-cat-5', name: 'Pasta', items: [
      { id: 'fb-29', name: 'Bolognese Pasta', description: 'Rich bolognese pasta with tender chicken cubes, full of savoury flavour.', price: 18.0, imageEmoji: '🍝', customizable: false },
      { id: 'fb-30', name: 'Carbonara Pasta', description: 'Creamy carbonara pasta with tender chicken cubes and a smooth cheesy finish.', price: 18.0, imageEmoji: '🍝', customizable: false },
      { id: 'fb-31', name: 'Pesto Pasta', description: 'Fresh basil pesto pasta with tender chicken cubes and a fragrant herbal touch.', price: 18.0, imageEmoji: '🍝', customizable: false },
    ]},
    { id: 'fb-cat-6', name: 'Soup + Sourdough Bread', items: [
      { id: 'fb-32', name: 'Mushroom Soup', description: 'Creamy mushroom soup with deep earthy flavour, served with warm sourdough bread.', price: 13.0, imageEmoji: '🍄', customizable: false },
      { id: 'fb-33', name: 'Roasted Tomato Soup', description: 'Smooth roasted tomato soup with a rich, comforting taste, paired with sourdough bread.', price: 13.0, imageEmoji: '🍅', customizable: false },
      { id: 'fb-34', name: "Chef's Daily Soup", description: 'A warm daily special crafted by our chef, served with freshly toasted sourdough bread.', price: 13.0, imageEmoji: '🍲', customizable: false },
    ]},
    { id: 'fb-cat-7', name: 'Kids Meal', items: [
      { id: 'fb-35', name: "Okinawa Kid's Meal", description: 'Bolognese pasta paired with chicken nugget & a drink.', price: 13.0, imageEmoji: '🧒', customizable: false },
      { id: 'fb-36', name: "Kid's Meal 2", description: 'Chicken nuggets paired with smooth scrambled egg, with a drink.', price: 13.0, imageEmoji: '🧒', customizable: false },
    ]},
  ];

  const FALLBACK_STORES = [
    { id: 'fb-s1', name: 'Okinawa Coffee – Bandar Sunway', address: 'Jalan PJS 11/6, Bandar Sunway, Selangor', hours: '8:00am – 10:00pm' },
    { id: 'fb-s2', name: 'Okinawa Coffee – Puchong IOI Mall', address: 'IOI Mall, Bandar Puchong Jaya, Selangor', hours: '10:00am – 10:00pm' },
    { id: 'fb-s3', name: 'Okinawa Coffee – Balakong', address: 'Jalan Balakong Jaya, Selangor', hours: '7:30am – 9:00pm' },
  ];

  const FALLBACK_REWARDS = [
    { id: 'fb-r1', name: 'Free Regular Drink', costType: 'STAMP', costValue: 8 },
    { id: 'fb-r2', name: 'RM5 Off Your Order', costType: 'POINTS', costValue: 200 },
    { id: 'fb-r3', name: 'Free Sourdough Toast', costType: 'POINTS', costValue: 150 },
    { id: 'fb-r4', name: 'RM10 Off Your Order', costType: 'POINTS', costValue: 380 },
  ];

  const MILKS = ['Full Cream', 'Oat', 'Fresh Low-Fat', 'Skim'];
  const SUGARS = ['0%', '25%', '50%', '75%', '100%'];
  const ICES = ['No Ice', 'Less Ice', 'Normal Ice', 'Extra Ice'];
  const ADDON_PRICES = { 'Extra Espresso Shot': 2.0, 'Pearls': 1.5, 'Grass Jelly': 1.5, 'Extra Cheese Foam': 2.5 };
  const SIZE_SURCHARGE = { Regular: 0, Large: 1.0 };
  const MILK_SURCHARGE = { 'Full Cream': 0, Oat: 2.0, 'Fresh Low-Fat': 0, Skim: 0 };
  const DELIVERY_FEE = 4.9;
  const TRACK_STAGES = ['PLACED', 'PREPARING', 'READY', 'COMPLETED'];
  const TRACK_LABELS = { PLACED: 'Placed', PREPARING: 'Preparing', READY: 'Ready', COMPLETED: 'Completed' };

  // ---------------------------------------------------------------------
  // State
  // ---------------------------------------------------------------------
  let S = {
    booting: true,
    offlineMode: false,
    authView: 'welcome', // welcome | signup | login
    user: null,
    view: 'home', // home | menu | rewards | orders | profile
    categories: [],
    activeCat: null,
    stores: [],
    rewards: [],
    loyalty: { points: 0, stamps: 0 },
    orders: [],
    cart: [], // { uid, menuItemId, name, imageEmoji, customization, qty, unitPrice, lineTotal }
    customize: null,
    cartOpen: false,
    checkoutOpen: false,
    trackingOrderId: null,
    fulfil: 'PICKUP',
    selectedStore: null,
    deliveryAddress: '',
    toast: null,
    installPromptEvent: null,
    installBannerDismissed: false,
  };

  // ---------------------------------------------------------------------
  // Utilities
  // ---------------------------------------------------------------------
  function fmt(n) { return 'RM' + Number(n).toFixed(2); }
  function uid() { return 'c_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function round2(n) { return Math.round(n * 100) / 100; }

  function getToken() { try { return localStorage.getItem(TOKEN_KEY); } catch (e) { return null; } }
  function setToken(t) { try { if (t) localStorage.setItem(TOKEN_KEY, t); else localStorage.removeItem(TOKEN_KEY); } catch (e) {} }

  async function apiFetch(path, opts) {
    opts = opts || {};
    const method = opts.method || 'GET';
    const auth = opts.auth !== false;
    const headers = { 'Content-Type': 'application/json' };
    if (auth) {
      const t = getToken();
      if (t) headers.Authorization = 'Bearer ' + t;
    }
    let res;
    try {
      res = await fetch(API_BASE_URL + path, {
        method,
        headers,
        body: opts.body ? JSON.stringify(opts.body) : undefined,
      });
    } catch (networkErr) {
      throw new Error('Could not reach the Okinawa Coffee server. Check config.js and that the backend is running.');
    }
    const isJson = (res.headers.get('content-type') || '').includes('application/json');
    const data = isJson ? await res.json() : null;
    if (!res.ok) throw new Error((data && data.error) || ('Request failed (' + res.status + ')'));
    return data;
  }

  function calculateUnitPrice(item, customization) {
    customization = customization || {};
    const base = Number(item.price);
    if (!item.customizable) return base;
    const size = SIZE_SURCHARGE.hasOwnProperty(customization.size) ? SIZE_SURCHARGE[customization.size] : 0;
    const milk = MILK_SURCHARGE.hasOwnProperty(customization.milk) ? MILK_SURCHARGE[customization.milk] : 0;
    const addons = (customization.addons || []).reduce((sum, name) => sum + (ADDON_PRICES[name] || 0), 0);
    return round2(base + size + milk + addons);
  }

  function cartCount() { return S.cart.reduce((a, c) => a + c.qty, 0); }
  function cartSubtotal() { return round2(S.cart.reduce((a, c) => a + c.lineTotal, 0)); }

  function showToast(msg) {
    S.toast = msg;
    render();
    setTimeout(() => { S.toast = null; render(); }, 1800);
  }

  // ---------------------------------------------------------------------
  // Data loading
  // ---------------------------------------------------------------------
  async function loadMenu() {
    try {
      const { categories } = await apiFetch('/menu', { auth: false });
      S.categories = categories;
      S.offlineMode = false;
    } catch (e) {
      S.categories = FALLBACK_CATEGORIES;
      S.offlineMode = true;
    }
    S.activeCat = S.activeCat || (S.categories[0] && S.categories[0].name);
  }

  async function loadStores() {
    try {
      const { stores } = await apiFetch('/stores', { auth: false });
      S.stores = stores;
    } catch (e) {
      S.stores = FALLBACK_STORES;
    }
    S.selectedStore = S.selectedStore || (S.stores[0] && S.stores[0].id);
  }

  async function loadRewards() {
    try {
      const { rewards } = await apiFetch('/loyalty/rewards', { auth: false });
      S.rewards = rewards;
    } catch (e) {
      S.rewards = FALLBACK_REWARDS;
    }
  }

  async function loadLoyalty() {
    if (!S.user) return;
    try {
      const data = await apiFetch('/loyalty/me');
      S.loyalty = { points: data.points, stamps: data.stamps };
    } catch (e) { /* leave last known value */ }
  }

  async function loadOrders() {
    if (!S.user) return;
    try {
      const { orders } = await apiFetch('/orders');
      S.orders = orders;
    } catch (e) { /* leave last known value */ }
  }

  async function boot() {
    await loadMenu();
    await loadStores();
    await loadRewards();

    const token = getToken();
    if (token) {
      try {
        const { user } = await apiFetch('/users/me');
        S.user = user;
        await loadLoyalty();
        await loadOrders();
      } catch (e) {
        setToken(null);
        S.user = null;
      }
    }

    S.booting = false;
    render();
  }

  // ---------------------------------------------------------------------
  // Icons (inline SVG, no external deps)
  // ---------------------------------------------------------------------
  function navIcon(name) {
    const icons = {
      home: '<svg viewBox="0 0 24 24" fill="none"><path d="M3 11L12 4l9 7M5 10v9a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1v-9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      menu: '<svg viewBox="0 0 24 24" fill="none"><path d="M6 3h9a3 3 0 013 3v13a1 1 0 01-1.5.87L12 17l-4.5 2.87A1 1 0 016 19V3z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
      rewards: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.3 6.8 19l1-5.8L3.6 9.1l5.8-.8L12 3z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
      orders: '<svg viewBox="0 0 24 24" fill="none"><path d="M6 2h9l3 3v17H6V2z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 9h6M9 13h6M9 17h3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
      profile: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="2"/><path d="M4 21c1.5-4.5 5-6 8-6s6.5 1.5 8 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    };
    return icons[name] || '';
  }

  // ---------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------
  function render() {
    if (S.booting) {
      root.innerHTML = '<div class="ok-loading">Brewing your app…</div>';
      return;
    }

    let html = '<div id="ok-phone">';

    if (!S.user) {
      html += renderAuth();
    } else {
      html += '<div id="ok-screen">';
      html += renderTopBar();
      if (S.offlineMode) {
        html += '<div class="ok-offline-banner">Demo mode — showing sample menu. Deploy your backend to enable real accounts &amp; orders.</div>';
      }
      if (S.installPromptEvent && !S.installBannerDismissed) {
        html += '<div class="ok-install-banner"><span>Install Okinawa Coffee as an app on your phone.</span><button id="ok-install-btn">Install</button><button class="ok-install-dismiss" id="ok-install-dismiss">✕</button></div>';
      }
      if (S.view === 'home') html += renderHome();
      else if (S.view === 'menu') html += renderMenu();
      else if (S.view === 'rewards') html += renderRewards();
      else if (S.view === 'orders') html += renderOrders();
      else if (S.view === 'profile') html += renderProfile();
      html += '</div>';
      html += renderNavbar();
      if (cartCount() > 0 && !S.checkoutOpen) html += renderCartFab();
    }

    html += '</div>'; // #ok-phone
    root.innerHTML = html;

    if (S.user) {
      if (S.customize) root.querySelector('#ok-phone').insertAdjacentHTML('beforeend', renderCustomizeSheet());
      if (S.cartOpen) root.querySelector('#ok-phone').insertAdjacentHTML('beforeend', renderCartSheet());
      if (S.checkoutOpen) root.querySelector('#ok-phone').insertAdjacentHTML('beforeend', renderCheckoutSheet());
      if (S.trackingOrderId) root.querySelector('#ok-phone').insertAdjacentHTML('beforeend', renderTrackingSheet());
    }
    if (S.toast) root.querySelector('#ok-phone').insertAdjacentHTML('beforeend', '<div class="ok-toast">✓ ' + esc(S.toast) + '</div>');

    bindEvents();
  }

  // ---- Auth screens ----
  function renderAuth() {
    if (S.authView === 'signup') {
      return (
        '<div class="ok-auth-form">' +
          '<div class="ok-title" style="font-size:24px;">Tell us about you</div>' +
          '<div class="ok-eyebrow" style="text-transform:none;letter-spacing:0;font-weight:400;margin:6px 0 22px;color:var(--coffee-light);">Just for your order &amp; rewards profile.</div>' +
          field('name', 'Full name', 'text', 'e.g. Aisyah Rahman') +
          field('email', 'Email', 'email', 'you@example.com') +
          field('phone', 'Phone number', 'tel', 'e.g. 012-345 6789') +
          field('password', 'Password', 'password', 'At least 6 characters') +
          '<button class="ok-primary-btn" id="ok-do-signup" style="margin-top:8px;"><span>Create account</span><span>→</span></button>' +
          '<div style="height:10px;"></div>' +
          '<button class="ok-secondary-btn" id="ok-goto-login">Back to login</button>' +
        '</div>'
      );
    }
    if (S.authView === 'login') {
      return (
        '<div class="ok-auth-form">' +
          '<div class="ok-title" style="font-size:24px;">Welcome back</div>' +
          '<div class="ok-eyebrow" style="text-transform:none;letter-spacing:0;font-weight:400;margin:6px 0 22px;color:var(--coffee-light);">Log in to order and track your rewards.</div>' +
          field('email', 'Email', 'email', 'you@example.com') +
          field('password', 'Password', 'password', 'Your password') +
          '<button class="ok-primary-btn" id="ok-do-login" style="margin-top:8px;"><span>Log in</span><span>→</span></button>' +
          '<div style="height:10px;"></div>' +
          '<button class="ok-secondary-btn" id="ok-goto-signup">Create an account instead</button>' +
        '</div>'
      );
    }
    return (
      '<div class="ok-auth-screen"><div class="ok-auth-content">' +
        '<div class="ok-auth-eyebrow">Okinawa Coffee</div>' +
        '<div class="ok-auth-title">Crafted with care,<br>sipped with joy.</div>' +
        '<div class="ok-auth-desc">Order ahead, skip the queue, and earn a free drink every 8 cups.</div>' +
        '<button class="ok-primary-btn" id="ok-goto-signup" style="background:var(--gold);color:var(--espresso);"><span>Create account</span><span>→</span></button>' +
        '<div style="height:12px;"></div>' +
        '<button class="ok-secondary-btn" id="ok-goto-login" style="background:transparent;border-color:rgba(244,235,218,.3);color:var(--cream);">I already have an account</button>' +
      '</div></div>'
    );
  }

  function field(name, label, type, placeholder) {
    return (
      '<div class="ok-field"><label>' + label + '</label>' +
      '<input id="ok-in-' + name + '" type="' + type + '" placeholder="' + placeholder + '" autocomplete="off" /></div>'
    );
  }

  function renderTopBar() {
    const titles = {
      home: { eyebrow: 'Good day', title: 'Hi, ' + esc((S.user.name || '').split(' ')[0] || 'there') },
      menu: { eyebrow: 'Order ahead', title: 'Menu' },
      rewards: { eyebrow: 'Okinawa Coffee rewards', title: 'Rewards' },
      orders: { eyebrow: 'Your history', title: 'Orders' },
      profile: { eyebrow: 'Account', title: 'Profile' },
    };
    const t = titles[S.view];
    let html = '<div class="ok-top"><div class="ok-eyebrow">' + t.eyebrow + '</div><div class="ok-title">' + t.title + '</div></div>';
    if (S.view === 'menu') {
      html += '<div class="ok-catrow">' + S.categories.map((c) =>
        '<div class="ok-cat ' + (S.activeCat === c.name ? 'active' : '') + '" data-cat="' + esc(c.name) + '">' + esc(c.name) + '</div>'
      ).join('') + '</div>';
    }
    return html;
  }

  // ---- Home ----
  const CATEGORY_ICONS = {
    'Signature Coffee Series': '☕', 'Coffee Series': '☕', 'Non-Coffee Series': '🍵',
    'Sourdough Sandwiches': '🥪', 'Pasta': '🍝', 'Soup + Sourdough Bread': '🍲', 'Kids Meal': '🧒',
  };

  function renderHome() {
    const allItems = S.categories.flatMap((c) => c.items);
    const signature = allItems.filter((i) => i.isSignature);
    let html = '';
    html += (
      '<div class="ok-hero">' +
        '<div class="ok-hero-eyebrow">Crafted with care, sipped with joy</div>' +
        '<div class="ok-hero-title">Okinawa Seasalt<br>Coffee Cloud</div>' +
        '<div class="ok-hero-desc">Our house signature — espresso topped with a seasalt milk cloud.</div>' +
        '<button class="ok-hero-btn" id="ok-hero-order">Order now →</button>' +
      '</div>'
    );
    html += '<div class="ok-quickrow">' + S.categories.map((c) =>
      '<div class="ok-quickchip" data-goto-cat="' + esc(c.name) + '"><div class="ic">' + (CATEGORY_ICONS[c.name] || '🍽️') + '</div><span>' + esc(c.name) + '</span></div>'
    ).join('') + '</div>';

    if (signature.length) {
      html += '<div class="ok-section"><div class="ok-h2">Signature drinks</div><div class="ok-grid" style="padding:0;">' +
        signature.map(itemCard).join('') + '</div></div>';
    }

    if (S.orders.length) {
      const o = S.orders[0];
      const names = o.items.map((i) => i.nameSnapshot).join(', ');
      html += (
        '<div class="ok-section" style="padding-top:0;">' +
          '<div class="ok-h2">Your last order</div>' +
          '<div class="ok-order-card" data-track="' + o.id + '">' +
            '<div style="font-weight:700;font-size:13.5px;">' + esc(names.slice(0, 34)) + (names.length > 34 ? '…' : '') + '</div>' +
            '<div style="font-size:11.5px;color:var(--coffee-light);margin-top:4px;">' + o.items.length + ' item(s) · ' + fmt(o.total) + '</div>' +
          '</div>' +
        '</div>'
      );
    }
    return html;
  }

  function itemCard(item) {
    return (
      '<div class="ok-item" data-open-item="' + esc(item.id) + '">' +
        '<div class="ok-item-ic">' + item.imageEmoji + '</div>' +
        '<div class="ok-item-body">' +
          '<div class="ok-item-name">' + esc(item.name) + (item.isSignature ? '<span class="ok-badge-new">Signature</span>' : '') + '</div>' +
          '<div class="ok-item-desc">' + esc(item.description) + '</div>' +
          '<div class="ok-item-price">' + fmt(item.price) + '</div>' +
        '</div>' +
        '<button class="ok-item-add" data-open-item="' + esc(item.id) + '">+</button>' +
      '</div>'
    );
  }

  // ---- Menu ----
  function renderMenu() {
    const cat = S.categories.find((c) => c.name === S.activeCat) || S.categories[0];
    if (!cat) return '<div class="ok-empty"><div class="t">No menu items yet</div></div>';
    return '<div class="ok-grid" style="padding-top:16px;">' + cat.items.map(itemCard).join('') + '</div>';
  }

  function findItem(itemId) {
    for (const c of S.categories) {
      const found = c.items.find((i) => i.id === itemId);
      if (found) return found;
    }
    return null;
  }

  // ---- Item customization sheet ----
  function renderCustomizeSheet() {
    const item = findItem(S.customize.itemId);
    if (!item) return '';
    const c = S.customize;
    const unit = calculateUnitPrice(item, c);
    const total = unit * c.qty;

    if (!item.customizable) {
      return (
        '<div class="ok-sheet-backdrop" id="ok-close-customize-bg"></div>' +
        '<div class="ok-sheet">' +
          '<div class="ok-sheet-close" id="ok-close-customize">✕</div>' +
          '<div class="ok-sheet-handle"></div>' +
          itemHeader(item) +
          '<div style="font-size:13px;color:var(--coffee);margin-top:8px;line-height:1.5;">' + esc(item.description) + '</div>' +
          '<div class="ok-optgroup" style="display:flex;justify-content:space-between;align-items:center;">' +
            '<div class="ok-optlabel" style="margin:0;">Quantity</div>' + stepper(c.qty) +
          '</div>' +
          '<button class="ok-primary-btn" id="ok-add-to-cart"><span>Add to cart</span><span>' + fmt(item.price * c.qty) + '</span></button>' +
        '</div>'
      );
    }

    return (
      '<div class="ok-sheet-backdrop" id="ok-close-customize-bg"></div>' +
      '<div class="ok-sheet">' +
        '<div class="ok-sheet-close" id="ok-close-customize">✕</div>' +
        '<div class="ok-sheet-handle"></div>' +
        itemHeader(item) +
        optGroup('Size', pill('Regular', null, c.size === 'Regular', 'size') + pill('Large', '+RM1', c.size === 'Large', 'size')) +
        optGroup('Milk', MILKS.map((m) => pill(m, m === 'Oat' ? '+RM2' : null, c.milk === m, 'milk')).join('')) +
        optGroup('Sugar level', SUGARS.map((s) => pill(s, null, c.sugar === s, 'sugar')).join('')) +
        (item.isColdOption ? optGroup('Ice level', ICES.map((s) => pill(s, null, c.ice === s, 'ice')).join('')) : '') +
        optGroup('Add-ons', Object.keys(ADDON_PRICES).map((name) =>
          '<div class="ok-pill ' + (c.addons.indexOf(name) > -1 ? 'sel' : '') + '" data-toggle-addon="' + esc(name) + '">' + esc(name) + ' <span class="plus">+RM' + ADDON_PRICES[name].toFixed(2) + '</span></div>'
        ).join('')) +
        '<div class="ok-optgroup"><div class="ok-optlabel">Note for barista</div>' +
          '<textarea class="ok-note" rows="2" placeholder="e.g. less foam please" id="ok-note-input">' + esc(c.note || '') + '</textarea></div>' +
        '<div class="ok-optgroup" style="display:flex;justify-content:space-between;align-items:center;">' +
          '<div class="ok-optlabel" style="margin:0;">Quantity</div>' + stepper(c.qty) +
        '</div>' +
        '<button class="ok-primary-btn" id="ok-add-to-cart"><span>Add to cart</span><span>' + fmt(total) + '</span></button>' +
      '</div>'
    );
  }

  function itemHeader(item) {
    return (
      '<div style="display:flex;gap:14px;align-items:center;margin:8px 0 4px;">' +
        '<div class="ok-item-ic" style="width:64px;height:64px;font-size:30px;">' + item.imageEmoji + '</div>' +
        '<div><div class="ok-title" style="font-size:19px;">' + esc(item.name) + '</div>' +
        '<div class="ok-eyebrow" style="text-transform:none;letter-spacing:0;font-weight:400;color:var(--coffee-light);margin-top:2px;">' + esc(item.description) + '</div></div>' +
      '</div>'
    );
  }

  function optGroup(label, inner) {
    return '<div class="ok-optgroup"><div class="ok-optlabel">' + label + '</div><div class="ok-pillrow">' + inner + '</div></div>';
  }

  function pill(label, suffix, selected, group) {
    return (
      '<div class="ok-pill ' + (selected ? 'sel' : '') + '" data-set="' + group + '" data-val="' + esc(label) + '">' +
        esc(label) + (suffix ? ' <span class="plus">' + suffix + '</span>' : '') +
      '</div>'
    );
  }

  function stepper(qty) {
    return (
      '<div class="ok-stepper"><button data-qty="-1">–</button><div class="n">' + qty + '</div><button data-qty="1">+</button></div>'
    );
  }

  // ---- Cart sheet ----
  function describeCustomization(c) {
    if (!c) return '';
    const parts = [];
    if (c.size) parts.push(c.size);
    if (c.milk) parts.push(c.milk);
    if (c.sugar) parts.push(c.sugar + ' sugar');
    if (c.ice) parts.push(c.ice);
    let line = parts.join(' · ');
    if (c.addons && c.addons.length) line += (line ? '<br>' : '') + '+ ' + c.addons.map(esc).join(', ');
    if (c.note) line += (line ? '<br>' : '') + 'Note: ' + esc(c.note);
    return line;
  }

  function renderCartSheet() {
    if (!S.cart.length) {
      return (
        '<div class="ok-sheet-backdrop" id="ok-close-cart-bg"></div>' +
        '<div class="ok-sheet"><div class="ok-sheet-close" id="ok-close-cart">✕</div><div class="ok-sheet-handle"></div>' +
        '<div class="ok-empty"><div class="ic">🛍️</div><div class="t">Your cart is empty</div><div class="d">Add something delicious from the menu.</div></div></div>'
      );
    }
    return (
      '<div class="ok-sheet-backdrop" id="ok-close-cart-bg"></div>' +
      '<div class="ok-sheet">' +
        '<div class="ok-sheet-close" id="ok-close-cart">✕</div><div class="ok-sheet-handle"></div>' +
        '<div class="ok-title" style="font-size:19px;margin:6px 0 4px;">Your cart</div>' +
        S.cart.map((line) => (
          '<div class="ok-cart-line">' +
            '<div class="ok-cart-line-body">' +
              '<div class="ok-cart-line-name">' + line.qty + '× ' + esc(line.name) + '</div>' +
              (describeCustomization(line.customization) ? '<div class="ok-cart-line-meta">' + describeCustomization(line.customization) + '</div>' : '') +
              '<div class="ok-cart-line-price">' + fmt(line.lineTotal) + '</div>' +
            '</div>' +
            '<button class="ok-ghost-btn" data-remove-cart="' + line.uid + '">Remove</button>' +
          '</div>'
        )).join('') +
        '<div style="margin-top:14px;"><div class="ok-row"><span>Subtotal</span><span>' + fmt(cartSubtotal()) + '</span></div></div>' +
        '<button class="ok-primary-btn" id="ok-go-checkout" style="margin-top:10px;"><span>Go to checkout</span><span>' + fmt(cartSubtotal()) + '</span></button>' +
      '</div>'
    );
  }

  // ---- Checkout sheet ----
  function renderCheckoutSheet() {
    const subtotal = cartSubtotal();
    const deliveryFee = S.fulfil === 'DELIVERY' ? DELIVERY_FEE : 0;
    const total = round2(subtotal + deliveryFee);
    return (
      '<div class="ok-sheet-backdrop" id="ok-close-checkout-bg"></div>' +
      '<div class="ok-sheet">' +
        '<div class="ok-sheet-close" id="ok-close-checkout">✕</div><div class="ok-sheet-handle"></div>' +
        '<div class="ok-title" style="font-size:19px;margin:6px 0 14px;">Checkout</div>' +
        '<div class="ok-toggle-row">' +
          '<div class="ok-toggle ' + (S.fulfil === 'PICKUP' ? 'active' : '') + '" data-fulfil="PICKUP">Pickup</div>' +
          '<div class="ok-toggle ' + (S.fulfil === 'DELIVERY' ? 'active' : '') + '" data-fulfil="DELIVERY">Delivery</div>' +
        '</div>' +
        (S.fulfil === 'PICKUP' ? (
          '<div class="ok-optlabel">Choose store</div>' +
          S.stores.map((s) => (
            '<div class="ok-store-card ' + (S.selectedStore === s.id ? 'sel' : '') + '" data-store="' + s.id + '">' +
              '<span>📍</span><div><div class="ok-store-name">' + esc(s.name) + '</div>' +
              '<div class="ok-store-meta">' + esc(s.address) + ' · ' + esc(s.hours) + '</div></div>' +
            '</div>'
          )).join('')
        ) : (
          '<div class="ok-field"><label>Delivery address</label><textarea id="ok-address-input" rows="2" placeholder="Unit, street, city">' + esc(S.deliveryAddress || '') + '</textarea></div>' +
          '<div style="font-size:11.5px;color:var(--coffee-light);margin:-6px 0 14px;">Estimated delivery: 35–45 mins</div>'
        )) +
        '<div class="ok-optlabel" style="margin-top:16px;">Payment</div>' +
        '<div class="ok-pay-note">' + (S.fulfil === 'PICKUP' ? "You'll pay at the counter when you collect your order." : "You'll pay cash to the rider on delivery.") + '</div>' +
        '<div style="margin-top:16px;">' +
          '<div class="ok-row"><span>Subtotal</span><span>' + fmt(subtotal) + '</span></div>' +
          (S.fulfil === 'DELIVERY' ? '<div class="ok-row"><span>Delivery fee</span><span>' + fmt(deliveryFee) + '</span></div>' : '') +
          '<div class="ok-row total"><span>Total</span><span>' + fmt(total) + '</span></div>' +
        '</div>' +
        '<button class="ok-primary-btn" id="ok-place-order" style="margin-top:14px;"><span>Place order</span><span>' + fmt(total) + '</span></button>' +
      '</div>'
    );
  }

  // ---- Tracking sheet ----
  function renderTrackingSheet() {
    const o = S.orders.find((x) => x.id === S.trackingOrderId);
    if (!o) return '';
    const idx = TRACK_STAGES.indexOf(o.status);
    const messages = {
      PLACED: "We've received your order and sent it to the store.",
      PREPARING: 'Your order is being prepared by our baristas.',
      READY: o.mode === 'DELIVERY' ? 'Your rider is on the way.' : "It's ready — come grab it at the counter!",
      COMPLETED: 'Order completed. Enjoy!',
    };
    return (
      '<div class="ok-sheet-backdrop" id="ok-close-track-bg"></div>' +
      '<div class="ok-sheet">' +
        '<div class="ok-sheet-close" id="ok-close-track">✕</div><div class="ok-sheet-handle"></div>' +
        '<div class="ok-title" style="font-size:19px;margin:6px 0 2px;">' + (o.mode === 'PICKUP' ? 'Order pickup' : 'Order delivery') + '</div>' +
        '<div class="ok-eyebrow" style="text-transform:none;letter-spacing:0;font-weight:400;color:var(--coffee-light);">' +
          esc(o.mode === 'PICKUP' ? ((o.store && o.store.name) || '') : (o.deliveryAddress || '')) + '</div>' +
        '<div class="ok-track-steps">' + TRACK_STAGES.map((stage, i) => (
          '<div class="ok-track-step"><div class="ok-track-dot ' + (i < idx ? 'done' : (i === idx ? 'now' : '')) + '">' +
          (i < idx ? '✓' : (i + 1)) + '</div><span>' + TRACK_LABELS[stage] + '</span></div>'
        )).join('') + '</div>' +
        '<div style="background:var(--cream-alt);border-radius:14px;padding:14px;margin-top:18px;font-size:12.5px;color:var(--coffee-light);">' + messages[o.status] + '</div>' +
        '<div style="margin-top:16px;">' +
          o.items.map((line) => '<div class="ok-row"><span>' + line.qty + '× ' + esc(line.nameSnapshot) + '</span><span>' + fmt(line.lineTotal) + '</span></div>').join('') +
          '<div class="ok-row total"><span>Total</span><span>' + fmt(o.total) + '</span></div>' +
        '</div>' +
      '</div>'
    );
  }

  // ---- Rewards ----
  function renderRewards() {
    const filled = S.loyalty.stamps % 8;
    return (
      '<div class="ok-section">' +
        '<div class="ok-stampcard">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;">' +
            '<div><div class="ok-eyebrow" style="color:var(--gold);">Stamp card</div>' +
            '<div style="font-family:var(--font-display);font-weight:700;font-size:19px;margin-top:4px;">' + filled + '/8 drinks</div></div>' +
            '<div style="text-align:right;"><div style="font-size:11px;color:rgba(244,235,218,.7);">Points balance</div>' +
            '<div style="font-weight:800;font-size:19px;">' + S.loyalty.points + '</div></div>' +
          '</div>' +
          '<div class="ok-stamp-grid">' + Array.from({ length: 8 }).map((_, i) =>
            '<div class="ok-stamp ' + (i < filled ? 'filled' : '') + '">' + (i < filled ? '☕' : '') + '</div>'
          ).join('') + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="ok-section" style="padding-top:0;"><div class="ok-h2">Redeem</div>' +
        S.rewards.map((r) => {
          const have = r.costType === 'STAMP' ? filled : S.loyalty.points;
          const can = have >= r.costValue;
          return (
            '<div class="ok-reward-card"><div><div class="ok-reward-name">' + esc(r.name) + '</div>' +
              '<div class="ok-reward-cost">' + (r.costType === 'STAMP' ? r.costValue + ' stamps' : r.costValue + ' points') + '</div></div>' +
              '<button class="ok-redeem-btn" data-redeem="' + r.id + '" ' + (can ? '' : 'disabled') + '>' + (can ? 'Redeem' : 'Locked') + '</button>' +
            '</div>'
          );
        }).join('') +
        '<div style="font-size:11.5px;color:var(--coffee-light);margin-top:6px;">Earn 1 point for every RM1 spent, and 1 stamp per drink ordered.</div>' +
      '</div>'
    );
  }

  // ---- Orders ----
  function renderOrders() {
    if (!S.orders.length) {
      return '<div class="ok-empty"><div class="ic">🧾</div><div class="t">No orders yet</div><div class="d">Your order history and receipts will show up here.</div></div>';
    }
    return '<div class="ok-section">' + S.orders.map((o) => {
      const isActive = o.status !== 'COMPLETED' && o.status !== 'CANCELLED';
      const names = o.items.map((i) => i.nameSnapshot).join(', ');
      return (
        '<div class="ok-order-card" data-track="' + o.id + '">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;">' +
            '<div><div style="font-weight:700;font-size:13.5px;">' + esc(names.slice(0, 34)) + (names.length > 34 ? '…' : '') + '</div>' +
            '<div style="font-size:11.5px;color:var(--coffee-light);margin-top:3px;">' +
              new Date(o.createdAt).toLocaleDateString('en-MY', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) +
              ' · ' + (o.mode === 'PICKUP' ? 'Pickup' : 'Delivery') + '</div></div>' +
            '<span class="ok-status-pill ' + (isActive ? 'active' : 'done') + '">' + TRACK_LABELS[o.status] + '</span>' +
          '</div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;">' +
            '<span style="font-weight:800;font-size:14px;">' + fmt(o.total) + '</span>' +
            '<span style="font-size:11.5px;font-weight:700;color:var(--coffee-light);">' + (isActive ? 'Tap to track →' : 'View receipt →') + '</span>' +
          '</div>' +
        '</div>'
      );
    }).join('') + '</div>';
  }

  // ---- Profile ----
  function renderProfile() {
    const u = S.user;
    return (
      '<div class="ok-section">' +
        '<div style="display:flex;gap:14px;align-items:center;margin-bottom:22px;">' +
          '<div class="ok-avatar">' + esc((u.name || '?').charAt(0).toUpperCase()) + '</div>' +
          '<div><div style="font-weight:700;font-size:16px;">' + esc(u.name) + '</div>' +
          '<div style="font-size:12.5px;color:var(--coffee-light);margin-top:2px;">' + esc(u.phone) + '</div></div>' +
        '</div>' +
        '<div class="ok-profile-row"><span>Email</span><span style="font-weight:400;color:var(--coffee-light);">' + esc(u.email) + '</span></div>' +
        '<div class="ok-profile-row"><span>Points balance</span><span style="font-weight:400;color:var(--coffee-light);">' + S.loyalty.points + '</span></div>' +
        '<div class="ok-profile-row" id="ok-signout" style="color:var(--clay);cursor:pointer;"><span>Sign out</span><span></span></div>' +
      '</div>'
    );
  }

  function renderNavbar() {
    const tabs = [['home', 'Home'], ['menu', 'Menu'], ['rewards', 'Rewards'], ['orders', 'Orders'], ['profile', 'Profile']];
    return '<div class="ok-navbar">' + tabs.map(([k, l]) =>
      '<div class="ok-navitem ' + (S.view === k ? 'active' : '') + '" data-nav="' + k + '">' + navIcon(k) + '<span>' + l + '</span></div>'
    ).join('') + '</div>';
  }

  function renderCartFab() {
    return (
      '<button class="ok-fab-cart" id="ok-open-cart">' +
        '<div class="l"><span class="count">' + cartCount() + '</span> View cart</div>' +
        '<div class="r">' + fmt(cartSubtotal()) + '</div>' +
      '</button>'
    );
  }

  // ---------------------------------------------------------------------
  // Actions
  // ---------------------------------------------------------------------
  function openItem(itemId) {
    const item = findItem(itemId);
    if (!item) return;
    if (!item.customizable) {
      S.customize = { itemId, qty: 1 };
      render();
      return;
    }
    S.customize = { itemId, size: 'Regular', milk: 'Full Cream', sugar: '100%', ice: 'Normal Ice', addons: [], qty: 1, note: '' };
    render();
  }

  function addToCart() {
    const c = S.customize;
    const item = findItem(c.itemId);
    if (!item) return;
    const customization = item.customizable
      ? { size: c.size, milk: c.milk, sugar: c.sugar, ice: item.isColdOption ? c.ice : undefined, addons: c.addons, note: c.note }
      : {};
    const unitPrice = calculateUnitPrice(item, customization);
    S.cart.push({
      uid: uid(), menuItemId: item.id, name: item.name, imageEmoji: item.imageEmoji,
      customization, qty: c.qty, unitPrice, lineTotal: round2(unitPrice * c.qty),
    });
    S.customize = null;
    render();
    showToast('Added to cart');
  }

  async function placeOrder() {
    const subtotal = cartSubtotal();
    const deliveryFee = S.fulfil === 'DELIVERY' ? DELIVERY_FEE : 0;
    const total = round2(subtotal + deliveryFee);

    if (S.fulfil === 'DELIVERY' && !S.deliveryAddress.trim()) {
      showToast('Add a delivery address');
      return;
    }
    if (S.offlineMode) {
      showToast('Connect a real backend to place orders (see README)');
      return;
    }

    const payload = {
      mode: S.fulfil,
      storeId: S.fulfil === 'PICKUP' ? S.selectedStore : undefined,
      deliveryAddress: S.fulfil === 'DELIVERY' ? S.deliveryAddress.trim() : undefined,
      paymentMethod: S.fulfil === 'PICKUP' ? 'pay_at_counter' : 'pay_on_delivery',
      items: S.cart.map((l) => ({ menuItemId: l.menuItemId, qty: l.qty, customization: l.customization })),
    };

    try {
      const { order } = await apiFetch('/orders', { method: 'POST', body: payload });
      S.cart = [];
      S.checkoutOpen = false;
      S.cartOpen = false;
      S.orders.unshift(order);
      S.trackingOrderId = order.id;
      await loadLoyalty();
      render();
      showToast('Order placed!');
      pollOrder(order.id);
    } catch (err) {
      showToast(err.message);
    }
  }

  function pollOrder(orderId) {
    const interval = setInterval(async () => {
      try {
        const { order } = await apiFetch('/orders/' + orderId);
        const idx = S.orders.findIndex((o) => o.id === orderId);
        if (idx > -1) S.orders[idx] = order;
        if (S.trackingOrderId === orderId) render();
        if (order.status === 'COMPLETED' || order.status === 'CANCELLED') clearInterval(interval);
      } catch (e) { /* transient error, keep polling */ }
    }, 4000);
  }

  async function redeemReward(rewardId) {
    if (S.offlineMode) {
      showToast('Connect a real backend to redeem rewards');
      return;
    }
    try {
      await apiFetch('/loyalty/rewards/' + rewardId + '/redeem', { method: 'POST' });
      await loadLoyalty();
      render();
      showToast('Reward redeemed!');
    } catch (err) {
      showToast(err.message);
    }
  }

  // ---------------------------------------------------------------------
  // Event binding
  // ---------------------------------------------------------------------
  function bindEvents() {
    const phone = root.querySelector('#ok-phone');
    if (!phone) return;
    const q = (sel) => phone.querySelectorAll(sel);
    const on = (sel, fn) => q(sel).forEach((el) => { el.onclick = fn; });

    on('#ok-goto-signup', () => { S.authView = 'signup'; render(); });
    on('#ok-goto-login', () => { S.authView = 'login'; render(); });

    on('#ok-do-signup', async () => {
      const name = phone.querySelector('#ok-in-name').value.trim();
      const email = phone.querySelector('#ok-in-email').value.trim();
      const phoneNum = phone.querySelector('#ok-in-phone').value.trim();
      const password = phone.querySelector('#ok-in-password').value;
      if (!name || !email || !phoneNum || !password) { showToast('Please fill in every field'); return; }
      try {
        const { token, user } = await apiFetch('/auth/signup', { method: 'POST', auth: false, body: { name, email, phone: phoneNum, password } });
        setToken(token);
        S.user = user;
        await loadLoyalty();
        await loadOrders();
        render();
        showToast('Welcome, ' + name.split(' ')[0] + '!');
      } catch (err) { showToast(err.message); }
    });

    on('#ok-do-login', async () => {
      const email = phone.querySelector('#ok-in-email').value.trim();
      const password = phone.querySelector('#ok-in-password').value;
      if (!email || !password) { showToast('Enter your email and password'); return; }
      try {
        const { token, user } = await apiFetch('/auth/login', { method: 'POST', auth: false, body: { email, password } });
        setToken(token);
        S.user = user;
        await loadLoyalty();
        await loadOrders();
        render();
      } catch (err) { showToast(err.message); }
    });

    on('[data-nav]', (e) => { S.view = e.currentTarget.getAttribute('data-nav'); render(); });

    on('[data-open-item]', (e) => { openItem(e.currentTarget.getAttribute('data-open-item')); });
    on('[data-goto-cat]', (e) => { S.view = 'menu'; S.activeCat = e.currentTarget.getAttribute('data-goto-cat'); render(); });
    on('#ok-hero-order', () => {
      const sig = S.categories.find((c) => c.name === 'Signature Coffee Series');
      if (sig) { S.view = 'menu'; S.activeCat = sig.name; render(); openItem(sig.items[0].id); }
    });
    on('[data-cat]', (e) => { S.activeCat = e.currentTarget.getAttribute('data-cat'); render(); });

    on('#ok-close-customize, #ok-close-customize-bg', () => { S.customize = null; render(); });
    on('[data-set]', (e) => {
      S.customize[e.currentTarget.getAttribute('data-set')] = e.currentTarget.getAttribute('data-val');
      render();
    });
    on('[data-toggle-addon]', (e) => {
      const name = e.currentTarget.getAttribute('data-toggle-addon');
      const idx = S.customize.addons.indexOf(name);
      if (idx > -1) S.customize.addons.splice(idx, 1); else S.customize.addons.push(name);
      render();
    });
    on('[data-qty]', (e) => {
      const d = parseInt(e.currentTarget.getAttribute('data-qty'), 10);
      S.customize.qty = Math.max(1, S.customize.qty + d);
      render();
    });
    on('#ok-add-to-cart', () => {
      const noteEl = phone.querySelector('#ok-note-input');
      if (noteEl && S.customize) S.customize.note = noteEl.value;
      addToCart();
    });

    on('#ok-open-cart', () => { S.cartOpen = true; render(); });
    on('#ok-close-cart, #ok-close-cart-bg', () => { S.cartOpen = false; render(); });
    on('[data-remove-cart]', (e) => {
      S.cart = S.cart.filter((c) => c.uid !== e.currentTarget.getAttribute('data-remove-cart'));
      render();
    });
    on('#ok-go-checkout', () => { S.cartOpen = false; S.checkoutOpen = true; render(); });

    on('#ok-close-checkout, #ok-close-checkout-bg', () => { S.checkoutOpen = false; render(); });
    on('[data-fulfil]', (e) => { S.fulfil = e.currentTarget.getAttribute('data-fulfil'); render(); });
    on('[data-store]', (e) => { S.selectedStore = e.currentTarget.getAttribute('data-store'); render(); });
    const addrEl = phone.querySelector('#ok-address-input');
    if (addrEl) addrEl.oninput = (e) => { S.deliveryAddress = e.target.value; };
    on('#ok-place-order', placeOrder);

    on('[data-track]', (e) => { S.trackingOrderId = e.currentTarget.getAttribute('data-track'); render(); });
    on('#ok-close-track, #ok-close-track-bg', () => { S.trackingOrderId = null; render(); });

    on('[data-redeem]', (e) => { redeemReward(e.currentTarget.getAttribute('data-redeem')); });

    on('#ok-signout', () => { setToken(null); S.user = null; S.authView = 'welcome'; S.cart = []; S.orders = []; render(); });

    on('#ok-install-btn', async () => {
      if (!S.installPromptEvent) return;
      S.installPromptEvent.prompt();
      await S.installPromptEvent.userChoice;
      S.installPromptEvent = null;
      render();
    });
    on('#ok-install-dismiss', () => { S.installBannerDismissed = true; render(); });
  }

  // ---------------------------------------------------------------------
  // PWA install prompt (Android/Chrome) + service worker registration
  // ---------------------------------------------------------------------
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    S.installPromptEvent = e;
    render();
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js').catch(() => { /* fine if this fails, e.g. in a preview context */ });
    });
  }

  boot();
})();
