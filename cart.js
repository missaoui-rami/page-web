// =============================================
//  SECRET CAKE — Cart System
// =============================================

const Cart = (() => {
  let items = JSON.parse(localStorage.getItem('sc_cart') || '[]');

  const save = () => localStorage.setItem('sc_cart', JSON.stringify(items));

  const totalQty = () => items.reduce((s, i) => s + i.qty, 0);

  const updateBadge = () => {
    const badge = document.getElementById('cart-badge');
    if (!badge) return;
    const q = totalQty();
    badge.textContent = q;
    badge.classList.toggle('visible', q > 0);
  };

  const render = () => {
    const body = document.getElementById('cart-body');
    if (!body) return;

    if (items.length === 0) {
      body.innerHTML = `
        <div class="cart-empty">
          <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
          <p>Votre panier est vide</p>
        </div>`;
      return;
    }

    body.innerHTML = items.map((item, idx) => `
      <div class="cart-item" data-idx="${idx}">
        <img class="cart-item-thumb" src="${item.img}" alt="${item.name}">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-cat">${item.category}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="Cart.changeQty(${idx}, -1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="Cart.changeQty(${idx}, 1)">+</button>
          </div>
        </div>
        <button class="cart-item-del" onclick="Cart.remove(${idx})" title="Supprimer">✕</button>
      </div>
    `).join('');
  };

  const open = () => {
    render();
    document.getElementById('cart-overlay').classList.add('open');
    document.getElementById('cart-drawer').classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    document.getElementById('cart-overlay').classList.remove('open');
    document.getElementById('cart-drawer').classList.remove('open');
    document.body.style.overflow = '';
  };

  const add = (name, category, imgSrc) => {
    const existing = items.find(i => i.name === name);
    if (existing) {
      existing.qty++;
    } else {
      items.push({ name, category, img: imgSrc, qty: 1 });
    }
    save();
    updateBadge();

    // Bump animation
    const badge = document.getElementById('cart-badge');
    if (badge) {
      badge.classList.remove('bump');
      void badge.offsetWidth; // reflow
      badge.classList.add('bump');
      setTimeout(() => badge.classList.remove('bump'), 500);
    }

    // Toast
    showToast(`✦ ${name} ajouté au panier`);
  };

  const remove = (idx) => {
    items.splice(idx, 1);
    save();
    updateBadge();
    render();
  };

  const changeQty = (idx, delta) => {
    items[idx].qty = Math.max(1, items[idx].qty + delta);
    save();
    updateBadge();
    render();
  };

  const checkout = () => {
    if (items.length === 0) return;
    close();
    // Redirect to contact page with cart info
    if (typeof Nav !== 'undefined') {
      Nav.go('contact');
    } else {
      window.location.href = 'checkout.html';;
    }
    showToast('📋 Votre commande a été transmise !');
    items = [];
    save();
    updateBadge();
  };

  const showToast = (msg) => {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2800);
  };

  const init = () => {
    updateBadge();
    const cartBtn = document.getElementById('cart-btn');
    if (cartBtn) cartBtn.addEventListener('click', open);
    const closeBtn = document.getElementById('cart-close');
    if (closeBtn) closeBtn.addEventListener('click', close);
    const overlay = document.getElementById('cart-overlay');
    if (overlay) overlay.addEventListener('click', close);
    const checkoutBtn = document.getElementById('cart-checkout');
    if (checkoutBtn) checkoutBtn.addEventListener('click', checkout);
  };

  return { init, add, remove, changeQty, open, close, updateBadge };
})();
