const imageUrl = (product) => `https://images.keurig.com/is/image/keurig/${product.image}?wid=480&fmt=png-alpha`;
const money = (price) => `$${price.toFixed(2)}`;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

export function productCard(product) {
  return `<article class="product-card">
    <div class="product-image"><img src="${imageUrl(product)}" alt="${escapeHtml(product.name)}" loading="lazy"></div>
    <div class="product-details">
    <h3>${escapeHtml(product.name)}</h3>
    <p class="price">${money(product.price)}</p>
    <button class="button buy-button" data-buy="${product.id}">BUY NOW</button></div>
  </article>`;
}

export function catalogView(products) {
  return `<section class="hero"><div class="wrap hero-content"><h1>Coffee makers</h1><p>Find the right coffee maker for your home.</p></div></section>
  <section class="catalog wrap" id="products"><div class="breadcrumbs">Home <span>/</span> Coffee Makers</div><div class="catalog-heading"><h2>Shop coffee makers</h2><span class="product-count">${products.length} products</span></div><div class="product-grid">${products.map(productCard).join('')}</div></section>`;
}

export function cartView(products) {
  const total = products.reduce((sum, product) => sum + product.price, 0);
  return `<section class="wrap inner-page"><div class="breadcrumbs"><a href="#/">Home</a> <span>/</span> Shopping Cart</div><div class="page-title"><div><p class="eyebrow">YOUR SELECTION</p><h1>Shopping cart</h1><p>${products.length} ${products.length === 1 ? 'item' : 'items'} in your cart</p></div>${products.length ? '<button class="text-button" data-clear>Empty cart</button>' : ''}</div>${products.length ? `<div class="cart-layout"><div class="cart-items">${products.map((product, index) => `<article class="cart-item"><img src="${imageUrl(product)}" alt="${escapeHtml(product.name)}"><div><h2>${escapeHtml(product.name)}</h2><p class="shipping">Free shipping</p><button class="text-button" data-remove="${index}">Remove</button></div><strong>${money(product.price)}</strong></article>`).join('')}</div><aside class="order-summary"><h2>Order summary</h2><div><span>Subtotal (${products.length})</span><strong>${money(total)}</strong></div><div><span>Shipping</span><span>Free</span></div><div class="summary-total"><span>Estimated total</span><strong>${money(total)}</strong></div><p>Taxes calculated at checkout.</p></aside></div>` : '<div class="empty-cart"><i data-lucide="shopping-bag"></i><h2>Your cart is empty</h2><p>Find a coffee maker that feels right at home.</p><a class="button" href="#/">SHOP COFFEE MAKERS</a></div>'}</section>`;
}

export function accountView(user, mode = 'login') {
  if (user) return `<section class="wrap inner-page account-page"><p class="eyebrow">YOUR ACCOUNT</p><h1>Welcome back</h1><p>Signed in as <strong>${escapeHtml(user.email || '')}</strong></p><button class="button account-submit" data-signout>LOG OUT</button></section>`;
  const creating = mode === 'register';
  return `<section class="wrap inner-page account-page"><p class="eyebrow">YOUR ACCOUNT</p><h1>${creating ? 'Create an account' : 'Welcome back'}</h1><p>${creating ? 'Create an account to get started.' : 'Sign in to your account.'}</p><div class="account-tabs"><a href="#/login" class="${creating ? '' : 'active'}">Sign in</a><a href="#/register" class="${creating ? 'active' : ''}">Create account</a></div><form id="auth-form" data-mode="${mode}"><label for="email">Email address</label><input id="email" name="email" type="email" autocomplete="email" required><label for="password">Password</label><input id="password" name="password" type="password" autocomplete="${creating ? 'new-password' : 'current-password'}" minlength="6" required><p class="form-error" role="alert" id="auth-error"></p><button class="button account-submit" type="submit">${creating ? 'CREATE ACCOUNT' : 'SIGN IN'}</button></form></section>`;
}