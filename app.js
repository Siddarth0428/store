(() => {
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const state = {
    products: [],
    categories: [],
    activeCategoryId: null,
    cart: {}, // productId -> qty
    currency: '$'
  };

  const fmt = (n) => {
    try {
      return `${state.currency}${Number(n).toFixed(2)}`;
    } catch {
      return `${state.currency}0.00`;
    }
  };

  // Sample catalog (front-end only). Can be wired to backend later.
  const catalog = {
    categories: [
      { id: 'fresh', name: 'Fresh Groceries', icon: '🥬', subtitle: 'Farm-to-door staples' },
      { id: 'home', name: 'Home Essentials', icon: '🧼', subtitle: 'Clean, stock, repeat' },
      { id: 'snacks', name: 'Snacks & Drinks', icon: '🍿', subtitle: 'Grab-and-go favorites' },
      { id: 'care', name: 'Personal Care', icon: '🧴', subtitle: 'Everyday self-care' }
    ],
    products: [
      { id: 'p1', categoryId: 'fresh', title: 'Organic Spinach', desc: 'Washed & ready. Rich in nutrients.', price: 3.49, tag: 'Organic', img: 'https://images.unsplash.com/photo-1546543990-2b0cbd3cfe4f?auto=format&fit=crop&w=900&q=60' },
      { id: 'p2', categoryId: 'fresh', title: 'Cherry Tomatoes', desc: 'Sweet bite, perfect for salads.', price: 4.25, tag: 'Fresh', img: 'https://images.unsplash.com/photo-1506801319218-943fd65dece6?auto=format&fit=crop&w=900&q=60' },
      { id: 'p3', categoryId: 'fresh', title: 'Bananas', desc: 'Naturally sweet, great for smoothies.', price: 1.29, tag: 'Value', img: 'https://images.unsplash.com/photo-1571771892130-8d1b3c8f58be?auto=format&fit=crop&w=900&q=60' },
      { id: 'p4', categoryId: 'fresh', title: 'Greek Yogurt', desc: 'Thick, creamy, protein-packed.', price: 6.99, tag: 'Popular', img: 'https://images.unsplash.com/photo-1540420773429-4cc6b8d1f3f4?auto=format&fit=crop&w=900&q=60' },

      { id: 'p5', categoryId: 'home', title: 'Dish Soap', desc: 'Cuts grease fast, fresh scent.', price: 5.49, tag: 'Clean', img: 'https://images.unsplash.com/photo-1585386959984-a4155223e4d0?auto=format&fit=crop&w=900&q=60' },
      { id: 'p6', categoryId: 'home', title: 'Paper Towels', desc: 'Strong sheets for everyday messes.', price: 9.99, tag: 'Stock up', img: 'https://images.unsplash.com/photo-1589998059171-5f6d2b7a6b9b?auto=format&fit=crop&w=900&q=60' },
      { id: 'p7', categoryId: 'home', title: 'Laundry Detergent', desc: 'Power clean with a gentle touch.', price: 14.49, tag: 'Fresh', img: 'https://images.unsplash.com/photo-1611252695845-99b8f9e8f9b1?auto=format&fit=crop&w=900&q=60' },
      { id: 'p8', categoryId: 'home', title: 'All-Purpose Cleaner', desc: 'Multi-surface spray for daily use.', price: 7.99, tag: 'Multi', img: 'https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=900&q=60' },

      { id: 'p9', categoryId: 'snacks', title: 'Trail Mix', desc: 'Nuts & dried fruit, perfectly balanced.', price: 8.49, tag: 'Energy', img: 'https://images.unsplash.com/photo-1505253216365-1d6b3a9f0d0d?auto=format&fit=crop&w=900&q=60' },
      { id: 'p10', categoryId: 'snacks', title: 'Protein Bars', desc: 'Chewy, filling, on-the-go.', price: 12.99, tag: 'Bestie', img: 'https://images.unsplash.com/photo-1598511723022-4d3b0bb1e7a4?auto=format&fit=crop&w=900&q=60' },
      { id: 'p11', categoryId: 'snacks', title: 'Sparkling Water', desc: 'Bubbles with a clean finish.', price: 10.49, tag: 'Chill', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=60' },
      { id: 'p12', categoryId: 'snacks', title: 'Dark Chocolate', desc: 'Smooth cocoa with rich flavor.', price: 6.75, tag: 'Treat', img: 'https://images.unsplash.com/photo-1481931715705-6816998f7db3?auto=format&fit=crop&w=900&q=60' },

      { id: 'p13', categoryId: 'care', title: 'Hand Cream', desc: 'Fast-absorbing hydration.', price: 7.49, tag: 'Hydrate', img: 'https://images.unsplash.com/photo-1612810436541-96f4c7d3e7a0?auto=format&fit=crop&w=900&q=60' },
      { id: 'p14', categoryId: 'care', title: 'Body Wash', desc: 'Foam-rich cleanse with a calm scent.', price: 9.25, tag: 'Soft', img: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=900&q=60' },
      { id: 'p15', categoryId: 'care', title: 'Shampoo', desc: 'Strengthen and restore shine.', price: 11.99, tag: 'Restore', img: 'https://images.unsplash.com/photo-1611930022073-83d6e9b8a3d8?auto=format&fit=crop&w=900&q=60' },
      { id: 'p16', categoryId: 'care', title: 'Toothpaste', desc: 'Cool mint, daily protection.', price: 3.99, tag: 'Daily', img: 'https://images.unsplash.com/photo-1588776814546-1f4b7c9d7e1c?auto=format&fit=crop&w=900&q=60' }
    ]
  };

  function loadState() {
    try {
      const raw = localStorage.getItem('onemart_cart');
      if (raw) state.cart = JSON.parse(raw) || {};
    } catch {}
  }

  function saveState() {
    try {
      localStorage.setItem('onemart_cart', JSON.stringify(state.cart));
    } catch {}
  }

  function cartCount() {
    return Object.values(state.cart).reduce((a, b) => a + (Number(b) || 0), 0);
  }

  function cartSubtotal() {
    let total = 0;
    for (const [pid, qty] of Object.entries(state.cart)) {
      const prod = state.products.find(p => p.id === pid);
      if (!prod) continue;
      total += prod.price * (Number(qty) || 0);
    }
    return total;
  }

  function deliveryCost(subtotal) {
    // Simple rule: free over $35
    const s = Number(subtotal) || 0;
    return s >= 35 || s === 0 ? 0 : 4.99;
  }

  function renderCategories() {
    state.categories = catalog.categories;
    const grid = $('#categoryGrid');
    if (!grid) return;

    grid.innerHTML = state.categories.map((c) => {
      return `
        <button type="button" class="category-card" data-cat="${c.id}" aria-label="${c.name}">
          <div class="category-top">
            <div class="category-ic" aria-hidden="true">${c.icon}</div>
            <div>
              <h3>${c.name}</h3>
              <p>${c.subtitle}</p>
            </div>
          </div>
        </button>
      `;
    }).join('');

    const first = state.categories[0]?.id;
    setActiveCategory(first);

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      setActiveCategory(btn.getAttribute('data-cat'));
    });
  }

  function setActiveCategory(catId) {
    state.activeCategoryId = catId;
    const cards = $$('.category-card');
    cards.forEach(el => {
      el.classList.toggle('active', el.getAttribute('data-cat') === catId);
    });

    const title = $('#productsTitle');
    const sub = $('#productsSubtitle');
    const cat = state.categories.find(c => c.id === catId);
    if (title) title.textContent = cat ? cat.name : 'Featured products';
    if (sub) sub.textContent = 'Add items to your cart — fast & easy.';

    renderProducts();
  }

  function renderProducts(filterText = '') {
    state.products = catalog.products;
    const grid = $('#productsGrid');
    if (!grid) return;

    const q = (filterText || '').trim().toLowerCase();
    const list = state.products.filter(p => p.categoryId === state.activeCategoryId);

    const filtered = !q ? list : list.filter(p => (p.title + ' ' + p.desc + ' ' + p.tag).toLowerCase().includes(q));

    grid.innerHTML = filtered.map((p) => {
      return `
        <div class="product-card" data-prod="${p.id}">
          <div class="product-thumb">
            <img src="${p.img}" alt="${p.title}" loading="lazy" />
          </div>
          <div class="product-meta">
            <div class="product-title">${p.title}</div>
            <div class="product-desc">${p.desc}</div>
          </div>
          <div class="product-bottom">
            <div>
              <div class="price">${fmt(p.price)}</div>
            </div>
            <div style="display:flex; flex-direction:column; gap:8px; align-items:flex-end">
              <span class="tag">${p.tag}</span>
              <button class="btn btn-primary" type="button" data-add="${p.id}" style="padding:10px 12px; border-radius:14px; font-size:13px;">
                Add
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Add to cart
    grid.querySelectorAll('[data-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.getAttribute('data-add');
        state.cart[pid] = (Number(state.cart[pid]) || 0) + 1;
        saveState();
        renderCart();
      });
    });
  }

  // Cart drawer
  const drawer = $('#cartDrawer');
  const overlay = $('#drawerOverlay');
  const openCartBtn = $('#openCart');
  const closeCartBtn = $('#closeCart');

  function openCart() {
    if (!drawer) return;
    drawer.setAttribute('data-drawer', 'open');
    if (overlay) overlay.hidden = false;
    drawer.setAttribute('aria-hidden', 'false');
  }

  function closeCart() {
    if (!drawer) return;
    drawer.removeAttribute('data-drawer');
    if (overlay) overlay.hidden = true;
    drawer.setAttribute('aria-hidden', 'true');
  }

  function renderCart() {
    const countEl = $('#cartCount');
    if (countEl) countEl.textContent = cartCount();

    const itemsWrap = $('#cartItems');
    const emptyEl = $('#cartEmpty');

    const subtotal = cartSubtotal();
    const delivery = deliveryCost(subtotal);
    const total = subtotal + delivery;

    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = fmt(val);
    };

    set('cartSubtotal', subtotal);
    set('cartDelivery', delivery);
    set('cartTotal', total);

    const entries = Object.entries(state.cart).filter(([, qty]) => (Number(qty) || 0) > 0);

    if (entries.length === 0) {
      if (itemsWrap) {
        itemsWrap.hidden = true;
        itemsWrap.innerHTML = '';
      }
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;
    if (itemsWrap) itemsWrap.hidden = false;

    const productById = new Map(state.products.map(p => [p.id, p]));

    itemsWrap.innerHTML = entries.map(([pid, qty]) => {
      const p = productById.get(pid);
      if (!p) return '';
      return `
        <div class="cart-item" data-cartitem="${pid}">
          <div class="cart-thumb"><img src="${p.img}" alt="${p.title}" loading="lazy" /></div>
          <div class="cart-mid">
            <div class="cart-title">${p.title}</div>
            <div class="cart-sub">${fmt(p.price)} each</div>
          </div>
          <div class="cart-actions">
            <div class="qty-controls" aria-label="Quantity controls">
              <button class="qty-btn" type="button" data-dec="${pid}" aria-label="Decrease">−</button>
              <div class="qty" aria-live="polite">${qty}</div>
              <button class="qty-btn" type="button" data-inc="${pid}" aria-label="Increase">+</button>
            </div>
            <div class="cart-price">${fmt(p.price * qty)}</div>
          </div>
        </div>
      `;
    }).join('');

    itemsWrap.querySelectorAll('[data-inc]').forEach((b) => {
      b.addEventListener('click', () => {
        const pid = b.getAttribute('data-inc');
        state.cart[pid] = (Number(state.cart[pid]) || 0) + 1;
        saveState();
        renderCart();
      });
    });

    itemsWrap.querySelectorAll('[data-dec]').forEach((b) => {
      b.addEventListener('click', () => {
        const pid = b.getAttribute('data-dec');
        state.cart[pid] = (Number(state.cart[pid]) || 0) - 1;
        if ((Number(state.cart[pid]) || 0) <= 0) delete state.cart[pid];
        saveState();
        renderCart();
      });
    });
  }

  function initCartUI() {
    if (openCartBtn) openCartBtn.addEventListener('click', openCart);
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
    if (overlay) overlay.addEventListener('click', closeCart);

    const checkoutBtn = $('#checkoutBtn');
    const checkoutMsg = $('#checkoutMsg');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        const total = cartSubtotal() + deliveryCost(cartSubtotal());
        if (cartCount() === 0) {
          if (checkoutMsg) checkoutMsg.textContent = 'Add at least one item to checkout.';
          return;
        }
        if (checkoutMsg) checkoutMsg.textContent = `Checkout demo: total ${fmt(total)}. (Wire to backend later.)`;
      });
    }
  }

  function initSearch() {
    const input = $('#searchInput');
    if (!input) return;
    let t = null;
    input.addEventListener('input', () => {
      clearTimeout(t);
      t = setTimeout(() => {
        renderProducts(input.value);
      }, 120);
    });
  }

  function initYear() {
    const y = $('#year');
    if (y) y.textContent = new Date().getFullYear();
  }

  function initForms() {
    // Login form (front-end demo)
    const lf = $('#loginForm');
    const lm = $('#loginMsg');
    if (lf) {
      lf.addEventListener('submit', (e) => {
        e.preventDefault();
        if (lm) {
          const form = new FormData(lf);
          const email = String(form.get('email') || '');
          lm.textContent = email ? `Signed in as ${email} (demo).` : 'Signed in (demo).';
        }
      });
    }

    const cf = $('#contactForm');
    const cm = $('#contactMsg');
    if (cf) {
      cf.addEventListener('submit', (e) => {
        e.preventDefault();
        if (cm) cm.textContent = 'Message sent. We’ll get back to you shortly (demo).';
        cf.reset();
      });
    }
  }

  // Initialize
  loadState();
  initYear();
  renderCategories();
  renderCart();
  initCartUI();
  initSearch();
  initForms();
})();

