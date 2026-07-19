const checkoutView = document.getElementById('checkoutView');
const confirmView = document.getElementById('confirmView');
const emptyCartView = document.getElementById('emptyCartView');
const orderLinesEl = document.getElementById('orderLines');
const sumSubtotalEl = document.getElementById('sumSubtotal');
const sumShippingEl = document.getElementById('sumShipping');
const sumTotalEl = document.getElementById('sumTotal');
const checkoutForm = document.getElementById('checkoutForm');
const checkoutStatus = document.getElementById('checkoutStatus');
const confirmText = document.getElementById('confirmText');

function renderOrderSummary() {
  const cart = getCart();
  const lines = cartLines(cart);

  if (lines.length === 0) {
    checkoutView.style.display = 'none';
    emptyCartView.style.display = 'block';
    return false;
  }

  orderLinesEl.innerHTML = lines.map(line => `
    <div class="order-line">
      <span class="oname">${line.name} × ${line.qty}</span>
      <span>${formatPrice(line.price * line.qty)}</span>
    </div>
  `).join('');

  const subtotal = cartSubtotal(cart);
  const shipping = subtotal >= 75 ? 0 : 6.5;
  sumSubtotalEl.textContent = formatPrice(subtotal);
  sumShippingEl.textContent = shipping === 0 ? 'Free' : formatPrice(shipping);
  sumTotalEl.textContent = formatPrice(subtotal + shipping);
  return true;
}

const hasItems = renderOrderSummary();

if (hasItems && checkoutForm) {
  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const required = ['email', 'firstName', 'lastName', 'address', 'city', 'postal', 'country', 'cardNumber', 'cardExpiry', 'cardCvc'];
    const missing = required.some(name => !checkoutForm[name].value.trim());

    if (missing) {
      checkoutStatus.textContent = 'Please fill in every field before placing your order.';
      return;
    }

    const email = checkoutForm.email.value.trim();
    const firstName = checkoutForm.firstName.value.trim();

    // No payment processor is connected — this is a front-end-only demo checkout.
    clearCart();
    checkoutView.style.display = 'none';
    confirmText.textContent = `Thanks, ${firstName}! A confirmation has been sent to ${email}.`;
    confirmView.style.display = 'block';
  });
}
