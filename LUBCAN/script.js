// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // Update cart count on every page
  updateCartCount();
});

// Cart functions (using localStorage)
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(id, name, price, image) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id, name, price: parseFloat(price.replace(/[^0-9.]/g, '')), image, quantity: 1 });
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  alert(`${name} added to cart!`);
}

function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const countEl = document.getElementById('cartCount');
  if (countEl) countEl.textContent = totalItems;
}

// For cart page – will be called there
function renderCartItems() {
  const container = document.getElementById('cartItems');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = '<p style="text-align:center; padding:3rem;">Your cart is empty.</p>';
    document.getElementById('cartTotal').textContent = 'KSh 0';
    return;
  }

  let html = '';
  let total = 0;

  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    html += `
      <div class="cart-item" style="display:flex; align-items:center; background:white; padding:1rem; border-radius:8px; margin-bottom:1rem; box-shadow:0 2px 8px rgba(0,0,0,0.08);">
        <img src="${item.image}" alt="${item.name}" style="width:90px; height:90px; object-fit:contain; margin-right:1.5rem;">
        <div style="flex:1;">
          <h4 style="margin:0;">${item.name}</h4>
          <p style="color:var(--orange); font-weight:700; margin:0.4rem 0;">KSh ${item.price.toLocaleString()}</p>
          <p>Qty: ${item.quantity}</p>
        </div>
        <div style="text-align:right;">
          <p style="font-weight:700; font-size:1.2rem;">KSh ${itemTotal.toLocaleString()}</p>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
  document.getElementById('cartTotal').textContent = `KSh ${total.toLocaleString()}`;
}