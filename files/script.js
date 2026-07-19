// ---------- State ----------
let state = {
  categories: new Set(),   // selected category filters (empty = all)
  maxPrice: 120,
  search: '',
  sort: 'featured',
};

const categoryFiltersEl = document.getElementById('categoryFilters');
const productGridEl = document.getElementById('productGrid');
const resultCountEl = document.getElementById('resultCount');
const priceRangeEl = document.getElementById('priceRange');
const priceValueEl = document.getElementById('priceValue');
const sortSelectEl = document.getElementById('sortSelect');
const searchInputEl = document.getElementById('searchInput');
const resetFiltersEl = document.getElementById('resetFilters');

// ---------- Build category filter checkboxes ----------
function renderCategoryFilters() {
  const cats = [...new Set(PRODUCTS.map(p => p.cat))];
  categoryFiltersEl.querySelectorAll('.dynamic-cat').forEach(el => el.remove());
  cats.forEach(cat => {
    const label = document.createElement('label');
    label.className = 'filter-option dynamic-cat';
    label.innerHTML = `<input type="checkbox" value="${cat}"> ${cat}`;
    label.querySelector('input').addEventListener('change', onFilterChange);
    categoryFiltersEl.appendChild(label);
  });
}

function onFilterChange(e) {
  const val = e.target.value;
  if (e.target.checked) state.categories.add(val);
  else state.categories.delete(val);
  renderProducts();
}

// ---------- Filtering / sorting ----------
function getFilteredProducts() {
  let list = PRODUCTS.filter(p => {
    const inCategory = state.categories.size === 0 || state.categories.has(p.cat);
    const inPrice = p.price <= state.maxPrice;
    const inSearch = p.name.toLowerCase().includes(state.search.toLowerCase())
      || p.cat.toLowerCase().includes(state.search.toLowerCase());
    return inCategory && inPrice && inSearch;
  });

  switch (state.sort) {
    case 'price-asc': list.sort((a, b) => a.price - b.price); break;
    case 'price-desc': list.sort((a, b) => b.price - a.price); break;
    case 'name-asc': list.sort((a, b) => a.name.localeCompare(b.name)); break;
    case 'rating-desc': list.sort((a, b) => b.rating - a.rating); break;
    default: break; // featured = catalog order
  }
  return list;
}

// ---------- Render product grid ----------
function renderProducts() {
  const list = getFilteredProducts();

  resultCountEl.textContent = list.length === PRODUCTS.length
    ? `Showing all ${list.length} products`
    : `Showing ${list.length} of ${PRODUCTS.length} products`;

  if (list.length === 0) {
    productGridEl.innerHTML = `<p class="empty-state">No pieces match those filters yet. Try widening your search.</p>`;
    return;
  }

  productGridEl.innerHTML = list.map(p => `
    <article class="product-card">
      <div class="product-photo" style="background:${p.color}18">
        <span class="stamp-tag">${p.cat}</span>
        ${potIcon(p.icon, p.color)}
      </div>
      <div class="product-body">
        <p class="product-cat">${p.cat}</p>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-price">${formatPrice(p.price)} · ★ ${p.rating}</p>
        <button class="add-btn" data-id="${p.id}">Add to cart</button>
      </div>
    </article>
  `).join('');

  productGridEl.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      addToCart(btn.dataset.id, 1);
      btn.textContent = 'Added ✓';
      btn.classList.add('added');
      setTimeout(() => { btn.textContent = 'Add to cart'; btn.classList.remove('added'); }, 1000);
      renderCart();
    });
  });
}

// ---------- Cart drawer ----------
const overlayEl = document.getElementById('overlay');
const cartDrawerEl = document.getElementById('cartDrawer');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const cartShippingEl = document.getElementById('cartShipping');
const cartTotalEl = document.getElementById('cartTotal');
const checkoutBtnEl = document.getElementById('checkoutBtn');

function openCart() {
  overlayEl.classList.add('open');
  cartDrawerEl.classList.add('open');
  cartDrawerEl.setAttribute('aria-hidden', 'false');
}
function closeCart() {
  overlayEl.classList.remove('open');
  cartDrawerEl.classList.remove('open');
  cartDrawerEl.setAttribute('aria-hidden', 'true');
}

document.getElementById('cartOpenBtn').addEventListener('click', openCart);
document.getElementById('cartCloseBtn').addEventListener('click', closeCart);
overlayEl.addEventListener('click', closeCart);

function renderCart() {
  const cart = getCart();
  const lines = cartLines(cart);
  cartCountEl.textContent = cartCount(cart);

  if (lines.length === 0) {
    cartItemsEl.innerHTML = `<p class="cart-empty">Your cart is empty. Add a piece you love from the shop.</p>`;
  } else {
    cartItemsEl.innerHTML = lines.map(line => `
      <div class="cart-line" data-id="${line.id}">
        <div class="thumb" style="background:${line.color}18">${potIcon(line.icon, line.color)}</div>
        <div class="info">
          <div class="name">${line.name}</div>
          <div class="unit">${formatPrice(line.price)} each</div>
        </div>
        <div class="qty-controls">
          <button class="qty-dec" aria-label="Decrease quantity">−</button>
          <span class="qty">${line.qty}</span>
          <button class="qty-inc" aria-label="Increase quantity">+</button>
        </div>
        <button class="remove-line">Remove</button>
      </div>
    `).join('');

    cartItemsEl.querySelectorAll('.cart-line').forEach(row => {
      const id = row.dataset.id;
      row.querySelector('.qty-inc').addEventListener('click', () => {
        const c = getCart();
        setQty(id, (c[id] || 0) + 1);
        renderCart();
      });
      row.querySelector('.qty-dec').addEventListener('click', () => {
        const c = getCart();
        setQty(id, (c[id] || 0) - 1);
        renderCart();
      });
      row.querySelector('.remove-line').addEventListener('click', () => {
        removeFromCart(id);
        renderCart();
      });
    });
  }

  const subtotal = cartSubtotal(cart);
  const shipping = subtotal === 0 || subtotal >= 75 ? 0 : 6.5;
  cartSubtotalEl.textContent = formatPrice(subtotal);
  cartShippingEl.textContent = shipping === 0 ? 'Free' : formatPrice(shipping);
  cartTotalEl.textContent = formatPrice(subtotal + shipping);
  checkoutBtnEl.disabled = lines.length === 0;
}

checkoutBtnEl.addEventListener('click', () => {
  window.location.href = 'checkout.html';
});

// ---------- Filter controls ----------
priceRangeEl.addEventListener('input', () => {
  state.maxPrice = Number(priceRangeEl.value);
  priceValueEl.textContent = state.maxPrice >= 120 ? 'Any price' : `Up to $${state.maxPrice}`;
  renderProducts();
});

sortSelectEl.addEventListener('change', () => {
  state.sort = sortSelectEl.value;
  renderProducts();
});

// Debounced search for smoother typing performance
let searchTimeout;
searchInputEl.addEventListener('input', () => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    state.search = searchInputEl.value.trim();
    renderProducts();
  }, 150);
});

resetFiltersEl.addEventListener('click', () => {
  state = { categories: new Set(), maxPrice: 120, search: '', sort: 'featured' };
  searchInputEl.value = '';
  sortSelectEl.value = 'featured';
  priceRangeEl.value = 120;
  priceValueEl.textContent = 'Any price';
  categoryFiltersEl.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
  renderProducts();
});

// ---------- Init ----------
renderCategoryFilters();
renderProducts();
renderCart();
