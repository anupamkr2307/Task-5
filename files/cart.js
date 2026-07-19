// Shared cart utilities — backed by localStorage so the cart persists across
// page loads and between the shop and checkout pages.

const CART_KEY = 'terraClayCart'; // { [productId]: quantity }

function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.error('Could not read cart from storage', e);
    return {};
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (e) {
    console.error('Could not save cart to storage', e);
  }
}

function addToCart(productId, qty = 1) {
  const cart = getCart();
  cart[productId] = (cart[productId] || 0) + qty;
  saveCart(cart);
  return cart;
}

function setQty(productId, qty) {
  const cart = getCart();
  if (qty <= 0) {
    delete cart[productId];
  } else {
    cart[productId] = qty;
  }
  saveCart(cart);
  return cart;
}

function removeFromCart(productId) {
  const cart = getCart();
  delete cart[productId];
  saveCart(cart);
  return cart;
}

function clearCart() {
  saveCart({});
}

function cartCount(cart) {
  return Object.values(cart).reduce((sum, q) => sum + q, 0);
}

function cartLines(cart) {
  return Object.entries(cart)
    .map(([id, qty]) => {
      const product = PRODUCTS.find(p => p.id === id);
      return product ? { ...product, qty } : null;
    })
    .filter(Boolean);
}

function cartSubtotal(cart) {
  return cartLines(cart).reduce((sum, line) => sum + line.price * line.qty, 0);
}

function formatPrice(n) {
  return `$${n.toFixed(2)}`;
}
